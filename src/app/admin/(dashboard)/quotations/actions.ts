"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { failTo, noticeTo, QUOTATION_TRANSITIONS } from "@/lib/action-error";
import { renderDocumentPDF } from "@/lib/pdf/render";
import { sendQuotationEmail } from "@/lib/mail";
import { parseCustomer, parseOptionalUuid } from "@/lib/document-input";
import { QUOTATION_STATUSES, clean, isUuid, oneOf, parseAmount } from "@/lib/validation";
import type { Quotation } from "@/lib/types";
import { formatDate } from "@/lib/format";

export type QuotationFormState = { status: "idle" | "success" | "error"; message: string };

function parseQuotationFields(formData: FormData) {
  const customer = parseCustomer(formData);
  const serviceDescription = clean(formData.get("serviceDescription"), 500);
  const amount = parseAmount(formData.get("amount"));
  const notes = clean(formData.get("notes"), 2000, false);

  let error = customer.error;
  if (!error && (!serviceDescription || !amount)) {
    error = "Please fill in all required fields with a valid amount.";
  }
  return { customer: customer.value, serviceDescription, amount, notes, error };
}

export async function createQuotation(
  _prevState: QuotationFormState,
  formData: FormData
): Promise<QuotationFormState> {
  const { supabase } = await requireAdmin();
  const f = parseQuotationFields(formData);
  const bookingRequestId = parseOptionalUuid(formData, "bookingRequestId");

  if (f.error || !f.amount) return { status: "error", message: f.error ?? "Invalid amount." };
  if (bookingRequestId === undefined) return { status: "error", message: "Invalid linked booking." };

  const { data, error } = await supabase
    .from("quotations")
    .insert({
      customer_name: f.customer.name,
      customer_phone: f.customer.phone,
      customer_email: f.customer.email,
      service_description: f.serviceDescription,
      amount: f.amount,
      notes: f.notes || null,
      booking_request_id: bookingRequestId,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Failed to create quotation:", error?.message);
    return { status: "error", message: "Something went wrong creating the quotation." };
  }

  revalidatePath("/admin/quotations");
  redirect(`/admin/quotations/${data.id}`);
}

export async function updateQuotationStatus(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();
  const status = oneOf(String(formData.get("status") ?? ""), QUOTATION_STATUSES);
  if (!isUuid(id) || !status) failTo("/admin/quotations", "Invalid request.");
  const back = `/admin/quotations/${id}`;

  const { data: current } = await supabase.from("quotations").select("status").eq("id", id).single();
  if (!current) failTo("/admin/quotations", "Quotation not found.");
  if (current.status === status) return;
  if (!QUOTATION_TRANSITIONS[current.status]?.includes(status)) {
    failTo(back, `A quotation that is "${current.status}" can't be changed to "${status}".`);
  }

  const { error } = await supabase.from("quotations").update({ status }).eq("id", id);
  if (error) {
    console.error("Failed to update quotation status:", error.message);
    failTo(back, "Could not update the status.");
  }

  revalidatePath(`/admin/quotations/${id}`);
  revalidatePath("/admin/quotations");
}

export async function sendQuotation(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/quotations", "Invalid quotation.");
  const back = `/admin/quotations/${id}`;

  const { data: quotation } = await supabase.from("quotations").select("*").eq("id", id).single<Quotation>();
  if (!quotation) failTo("/admin/quotations", "Quotation not found.");

  let sendFailed = false;
  try {
  const pdf = await renderDocumentPDF({
    kind: "Quotation",
    number: quotation.number,
    date: formatDate(quotation.created_at),
    status: "sent",
    customer: { name: quotation.customer_name, phone: quotation.customer_phone, email: quotation.customer_email },
    lineItems: [{ description: quotation.service_description, quantity: 1, unitPrice: quotation.amount }],
    total: quotation.amount,
    notes: quotation.notes,
  });

  await sendQuotationEmail({
    to: quotation.customer_email,
    customerName: quotation.customer_name,
    number: quotation.number,
    pdf,
  });
  } catch (err) {
    console.error("Quotation email failed:", err);
    sendFailed = true;
  }
  if (sendFailed) failTo(back, "The email could not be sent. Check the Resend settings and try again.");

  // Re-sending must not downgrade an accepted or declined quotation.
  const { error } = await supabase.from("quotations").update({ status: "sent" }).eq("id", id).in("status", ["draft", "expired"]);
  if (error) console.error("Quotation emailed but status update failed:", error.message);

  if (quotation.booking_request_id) {
    await supabase.from("booking_requests").update({ status: "quoted" }).eq("id", quotation.booking_request_id).in("status", ["new", "contacted"]);
    revalidatePath("/admin/leads");
  }

  revalidatePath(`/admin/quotations/${id}`);
  revalidatePath("/admin/quotations");
  noticeTo(back, `Quotation emailed to ${quotation.customer_email}.`);
}

export async function updateQuotation(
  id: string,
  _prevState: QuotationFormState,
  formData: FormData
): Promise<QuotationFormState> {
  const { supabase } = await requireAdmin();
  const f = parseQuotationFields(formData);

  if (!isUuid(id)) return { status: "error", message: "Invalid quotation." };
  if (f.error || !f.amount) return { status: "error", message: f.error ?? "Invalid amount." };

  const { error } = await supabase
    .from("quotations")
    .update({
      customer_name: f.customer.name,
      customer_phone: f.customer.phone,
      customer_email: f.customer.email,
      service_description: f.serviceDescription,
      amount: f.amount,
      notes: f.notes || null,
    })
    .eq("id", id);

  if (error) {
    console.error("Failed to update quotation:", error.message);
    return { status: "error", message: "Something went wrong saving the quotation." };
  }

  revalidatePath(`/admin/quotations/${id}`);
  revalidatePath("/admin/quotations");
  return { status: "success", message: "" };
}

export async function deleteQuotation(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/quotations", "Invalid quotation.");

  const { error } = await supabase.from("quotations").delete().eq("id", id);
  if (error) {
    console.error("Failed to delete quotation:", error.message);
    failTo(`/admin/quotations/${id}`, "Could not delete the quotation.");
  }

  revalidatePath("/admin/quotations");
  redirect("/admin/quotations");
}

export async function duplicateQuotation(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/quotations", "Invalid quotation.");

  const { data: quotation } = await supabase.from("quotations").select("*").eq("id", id).single<Quotation>();
  if (!quotation) failTo("/admin/quotations", "Quotation not found.");

  const { data, error } = await supabase
    .from("quotations")
    .insert({
      booking_request_id: quotation.booking_request_id,
      customer_name: quotation.customer_name,
      customer_phone: quotation.customer_phone,
      customer_email: quotation.customer_email,
      service_description: quotation.service_description,
      amount: quotation.amount,
      notes: quotation.notes,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Failed to duplicate quotation:", error?.message);
    failTo(`/admin/quotations/${id}`, "Could not duplicate the quotation.");
  }

  redirect(`/admin/quotations/${data.id}`);
}

export async function convertQuotationToInvoice(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/quotations", "Invalid quotation.");

  const { data: quotation } = await supabase.from("quotations").select("*").eq("id", id).single<Quotation>();
  if (!quotation) failTo("/admin/quotations", "Quotation not found.");

  const { data: existing } = await supabase.from("invoices").select("id").eq("quotation_id", id).neq("status", "cancelled").limit(1);
  if (existing?.length) redirect(`/admin/invoices/${existing[0].id}`);

  const { data: invoice, error } = await supabase
    .from("invoices")
    .insert({
      quotation_id: quotation.id,
      booking_request_id: quotation.booking_request_id,
      customer_name: quotation.customer_name,
      customer_phone: quotation.customer_phone,
      customer_email: quotation.customer_email,
      line_items: [{ description: quotation.service_description, quantity: 1, unit_price: quotation.amount }],
      total: quotation.amount,
    })
    .select("id")
    .single();

  if (error || !invoice) {
    console.error("Failed to convert quotation:", error?.message);
    failTo(`/admin/quotations/${id}`, "Could not create an invoice from this quotation.");
  }

  redirect(`/admin/invoices/${invoice.id}`);
}
