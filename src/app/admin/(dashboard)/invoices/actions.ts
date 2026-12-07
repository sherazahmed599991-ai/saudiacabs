"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { failTo, noticeTo, INVOICE_TRANSITIONS } from "@/lib/action-error";
import { renderDocumentPDF } from "@/lib/pdf/render";
import { sendInvoiceEmail } from "@/lib/mail";
import { hasRejectedLines, parseCustomer, parseLineItems, parseOptionalUuid, sumLineItems } from "@/lib/document-input";
import { INVOICE_STATUSES, PAYMENT_METHODS, clean, isUuid, oneOf } from "@/lib/validation";
import type { Invoice } from "@/lib/types";
import { formatDate } from "@/lib/format";

export type InvoiceFormState = { status: "idle" | "success" | "error"; message: string };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseDueDate(formData: FormData): { value: string | null; error?: string } {
  const raw = clean(formData.get("dueDate"), 10);
  if (!raw) return { value: null };
  if (!DATE_RE.test(raw) || Number.isNaN(Date.parse(raw))) return { value: null, error: "Please enter a valid due date." };
  return { value: raw };
}

export async function createInvoice(_prevState: InvoiceFormState, formData: FormData): Promise<InvoiceFormState> {
  const { supabase } = await requireAdmin();

  const customer = parseCustomer(formData);
  const dueDate = parseDueDate(formData);
  const quotationId = parseOptionalUuid(formData, "quotationId");
  const bookingRequestId = parseOptionalUuid(formData, "bookingRequestId");
  const lineItems = parseLineItems(formData.get("lineItems"));

  if (customer.error) return { status: "error", message: customer.error };
  if (dueDate.error) return { status: "error", message: dueDate.error };
  if (quotationId === undefined || bookingRequestId === undefined) {
    return { status: "error", message: "Invalid linked record." };
  }
  if (lineItems.length === 0) {
    return { status: "error", message: "Please add at least one valid line item." };
  }
  if (hasRejectedLines(formData.get("lineItems"), lineItems)) {
    return { status: "error", message: "A line item is incomplete. Each needs a description, a quantity above 0 and a unit price." };
  }

  // Total is always computed server-side from the validated line items.
  const total = sumLineItems(lineItems);

  const { data, error } = await supabase
    .from("invoices")
    .insert({
      customer_name: customer.value.name,
      customer_phone: customer.value.phone,
      customer_email: customer.value.email,
      line_items: lineItems,
      total,
      due_date: dueDate.value,
      quotation_id: quotationId,
      booking_request_id: bookingRequestId,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Failed to create invoice:", error?.message);
    return { status: "error", message: "Something went wrong creating the invoice." };
  }

  revalidatePath("/admin/invoices");
  redirect(`/admin/invoices/${data.id}`);
}

export async function sendInvoice(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/invoices", "Invalid invoice.");
  const back = `/admin/invoices/${id}`;

  const { data: invoice } = await supabase.from("invoices").select("*").eq("id", id).single<Invoice>();
  if (!invoice) failTo("/admin/invoices", "Invoice not found.");
  if (invoice.status === "cancelled") failTo(back, "A cancelled invoice can't be emailed.");

  let sendFailed = false;
  try {
  const pdf = await renderDocumentPDF({
    kind: "Invoice",
    number: invoice.number,
    date: formatDate(invoice.created_at),
    status: invoice.status === "draft" ? "sent" : invoice.status,
    customer: { name: invoice.customer_name, phone: invoice.customer_phone, email: invoice.customer_email },
    lineItems: invoice.line_items.map((i) => ({
      description: i.description,
      quantity: i.quantity,
      unitPrice: i.unit_price,
    })),
    total: invoice.total,
    extraFields: invoice.due_date ? [{ label: "Due Date", value: invoice.due_date }] : undefined,
  });

  await sendInvoiceEmail({
    to: invoice.customer_email,
    customerName: invoice.customer_name,
    number: invoice.number,
    pdf,
  });
  } catch (err) {
    console.error("Invoice email failed:", err);
    sendFailed = true;
  }
  if (sendFailed) failTo(back, "The email could not be sent. Check the Resend settings and try again.");

  // Don't downgrade a paid/cancelled invoice back to "sent" just because it was re-emailed.
  if (invoice.status === "draft") {
    const { error } = await supabase
      .from("invoices")
      .update({ status: "sent" })
      .eq("id", id);
    if (error) console.error("Invoice emailed but status update failed:", error.message);
  }

  revalidatePath(`/admin/invoices/${id}`);
  revalidatePath("/admin/invoices");
  noticeTo(back, `Invoice emailed to ${invoice.customer_email}.`);
}

export async function markInvoicePaid(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();
  const paymentMethod = oneOf(String(formData.get("paymentMethod") ?? "cash"), PAYMENT_METHODS);
  if (!isUuid(id)) failTo("/admin/invoices", "Invalid invoice.");
  const back = `/admin/invoices/${id}`;
  if (!paymentMethod) failTo(back, "Invalid payment method.");

  // One atomic database call (supabase/006): locks the invoice, rejects
  // paid/cancelled ones, inserts the receipt and flips the status together.
  const { error } = await supabase.rpc("mark_invoice_paid", { p_invoice_id: id, p_method: paymentMethod });
  if (error) {
    console.error("mark_invoice_paid failed:", error.message);
    const msg = error.message ?? "";
    failTo(
      back,
      /already (paid|cancelled)/.test(msg)
        ? "This invoice is already paid or cancelled."
        : /could not find the function|does not exist|PGRST202/i.test(msg + (error.code ?? ""))
          ? "The payment function is missing in the database. Run supabase/009_mark_invoice_paid.sql in the Supabase SQL Editor."
          : /invoice not found/.test(msg)
            ? "The database could not see this invoice. Make sure your login email is in the admin_users table."
            : `Could not mark the invoice as paid. (ref: ${error.code || "db"})`
    );
  }

  revalidatePath(`/admin/invoices/${id}`);
  revalidatePath("/admin/invoices");
  revalidatePath("/admin/receipts");
  noticeTo(back, "Marked as paid. The receipt is in Receipts.");
}

export async function updateInvoiceStatus(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();
  const status = oneOf(String(formData.get("status") ?? ""), INVOICE_STATUSES);
  if (!isUuid(id) || !status) failTo("/admin/invoices", "Invalid request.");
  const back = `/admin/invoices/${id}`;

  const { data: current } = await supabase.from("invoices").select("status").eq("id", id).single();
  if (!current) failTo("/admin/invoices", "Invoice not found.");
  if (current.status === status) return;
  if (status === "paid") failTo(back, 'Use "Mark as Paid" so a receipt is created.');
  if (!INVOICE_TRANSITIONS[current.status]?.includes(status)) {
    failTo(back, `An invoice that is "${current.status}" can't be changed to "${status}".`);
  }

  const { error } = await supabase.from("invoices").update({ status }).eq("id", id);
  if (error) {
    console.error("Failed to update invoice status:", error.message);
    failTo(back, "Could not update the status.");
  }

  revalidatePath(`/admin/invoices/${id}`);
  revalidatePath("/admin/invoices");
}

export async function updateInvoice(id: string, _prevState: InvoiceFormState, formData: FormData): Promise<InvoiceFormState> {
  const { supabase } = await requireAdmin();

  const customer = parseCustomer(formData);
  const dueDate = parseDueDate(formData);
  const lineItems = parseLineItems(formData.get("lineItems"));

  if (!isUuid(id)) return { status: "error", message: "Invalid invoice." };
  if (customer.error) return { status: "error", message: customer.error };
  if (dueDate.error) return { status: "error", message: dueDate.error };
  if (lineItems.length === 0) {
    return { status: "error", message: "Please add at least one valid line item." };
  }
  if (hasRejectedLines(formData.get("lineItems"), lineItems)) {
    return { status: "error", message: "A line item is incomplete. Each needs a description, a quantity above 0 and a unit price." };
  }

  const total = sumLineItems(lineItems);

  const { data: current } = await supabase.from("invoices").select("status").eq("id", id).single();
  if (!current) return { status: "error", message: "Invoice not found." };
  if (current.status === "paid" || current.status === "cancelled") {
    return { status: "error", message: `A ${current.status} invoice can't be edited. Duplicate it instead.` };
  }

  const { error } = await supabase
    .from("invoices")
    .update({
      customer_name: customer.value.name,
      customer_phone: customer.value.phone,
      customer_email: customer.value.email,
      line_items: lineItems,
      total,
      due_date: dueDate.value,
    })
    .eq("id", id);

  if (error) {
    console.error("Failed to update invoice:", error.message);
    return { status: "error", message: "Something went wrong saving the invoice." };
  }

  revalidatePath(`/admin/invoices/${id}`);
  revalidatePath("/admin/invoices");
  return { status: "success", message: "" };
}

export async function deleteInvoice(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/invoices", "Invalid invoice.");

  // receipts.invoice_id is ON DELETE RESTRICT (supabase/006): a paid invoice
  // must have its receipt deleted deliberately first.
  const { error } = await supabase.from("invoices").delete().eq("id", id);
  if (error) {
    console.error("Failed to delete invoice:", error.message);
    failTo(
      `/admin/invoices/${id}`,
      error.code === "23503" ? "This invoice has a receipt. Delete the receipt first." : "Could not delete the invoice."
    );
  }

  revalidatePath("/admin/invoices");
  revalidatePath("/admin/receipts");
  redirect("/admin/invoices");
}

export async function duplicateInvoice(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/invoices", "Invalid invoice.");

  const { data: invoice } = await supabase.from("invoices").select("*").eq("id", id).single<Invoice>();
  if (!invoice) failTo("/admin/invoices", "Invoice not found.");

  const { data, error } = await supabase
    .from("invoices")
    .insert({
      quotation_id: invoice.quotation_id,
      booking_request_id: invoice.booking_request_id,
      customer_name: invoice.customer_name,
      customer_phone: invoice.customer_phone,
      customer_email: invoice.customer_email,
      line_items: invoice.line_items,
      total: invoice.total,
      due_date: invoice.due_date,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Failed to duplicate invoice:", error?.message);
    failTo(`/admin/invoices/${id}`, "Could not duplicate the invoice.");
  }

  redirect(`/admin/invoices/${data.id}`);
}
