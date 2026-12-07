"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { failTo, noticeTo } from "@/lib/action-error";
import { renderDocumentPDF } from "@/lib/pdf/render";
import { sendReceiptEmail } from "@/lib/mail";
import { PAYMENT_METHODS, isUuid, oneOf, parseAmount } from "@/lib/validation";
import type { ReceiptWithInvoice } from "@/lib/types";
import { formatDate, humanize } from "@/lib/format";

export type ReceiptEditState = { status: "idle" | "success" | "error"; message: string };

export async function sendReceipt(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/receipts", "Invalid receipt.");
  const back = `/admin/receipts/${id}`;

  const { data: receipt } = await supabase
    .from("receipts")
    .select("*, invoice:invoices(*)")
    .eq("id", id)
    .single<ReceiptWithInvoice>();

  if (!receipt) failTo("/admin/receipts", "Receipt not found.");

  const { invoice } = receipt;

  let sendFailed = false;
  try {
  const pdf = await renderDocumentPDF({
    kind: "Receipt",
    number: receipt.number,
    date: formatDate(receipt.paid_at),
    customer: { name: invoice.customer_name, phone: invoice.customer_phone, email: invoice.customer_email },
    lineItems: [
      { description: `Payment for Invoice ${invoice.number}`, quantity: 1, unitPrice: receipt.amount_paid },
    ],
    total: receipt.amount_paid,
    extraFields: [
      { label: "Payment Method", value: humanize(receipt.payment_method) },
      { label: "Invoice", value: invoice.number },
    ],
  });

  await sendReceiptEmail({
    to: invoice.customer_email,
    customerName: invoice.customer_name,
    number: receipt.number,
    pdf,
  });
  } catch (err) {
    console.error("Receipt email failed:", err);
    sendFailed = true;
  }
  if (sendFailed) failTo(back, "The email could not be sent. Check the Resend settings and try again.");

  revalidatePath(`/admin/receipts/${id}`);
  noticeTo(back, `Receipt emailed to ${invoice.customer_email}.`);
}

export async function updateReceipt(
  id: string,
  _prevState: ReceiptEditState,
  formData: FormData
): Promise<ReceiptEditState> {
  const { supabase } = await requireAdmin();

  const amountPaid = parseAmount(formData.get("amountPaid"));
  const paymentMethod = oneOf(String(formData.get("paymentMethod") ?? ""), PAYMENT_METHODS);
  const paidAtRaw = String(formData.get("paidAt") ?? "").trim();
  // The date field means a Saudi calendar day; noon keeps it on that day.
  const paidAtMs = /^\d{4}-\d{2}-\d{2}$/.test(paidAtRaw) ? Date.parse(`${paidAtRaw}T12:00:00+03:00`) : NaN;

  if (!isUuid(id)) return { status: "error", message: "Invalid receipt." };
  if (!amountPaid || !paymentMethod || !paidAtRaw || Number.isNaN(paidAtMs)) {
    return { status: "error", message: "Please provide a valid amount, payment method and payment date." };
  }

  // A receipt records payment in full: its amount must match the invoice total.
  const { data: current } = await supabase.from("receipts").select("invoice:invoices(total)").eq("id", id).single();
  const inv = current?.invoice as { total: number } | { total: number }[] | null | undefined;
  const total = Array.isArray(inv) ? inv[0]?.total : inv?.total;
  if (total == null) return { status: "error", message: "Receipt not found." };
  if (Math.round(Number(total) * 100) !== Math.round(amountPaid * 100)) {
    return { status: "error", message: "The amount must match the invoice total. Edit the invoice first if the price changed." };
  }

  const { error } = await supabase
    .from("receipts")
    .update({ amount_paid: amountPaid, payment_method: paymentMethod, paid_at: new Date(paidAtMs).toISOString() })
    .eq("id", id);

  if (error) {
    console.error("Failed to update receipt:", error.message);
    return { status: "error", message: "Something went wrong saving the receipt." };
  }

  revalidatePath(`/admin/receipts/${id}`);
  revalidatePath("/admin/receipts");
  return { status: "success", message: "" };
}

export async function deleteReceipt(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/receipts", "Invalid receipt.");

  const { data: receipt } = await supabase.from("receipts").select("invoice_id").eq("id", id).single();

  const { error: deleteError } = await supabase.from("receipts").delete().eq("id", id);
  if (deleteError) {
    console.error("Failed to delete receipt:", deleteError.message);
    failTo(`/admin/receipts/${id}`, "Could not delete the receipt.");
  }

  // A receipt only exists because its invoice was marked paid: removing the
  // receipt without reverting the invoice would leave it stuck as "paid"
  // with no proof of payment, so put it back in "sent" status.
  if (receipt?.invoice_id) {
    const { error } = await supabase.from("invoices").update({ status: "sent" }).eq("id", receipt.invoice_id);
    if (error) {
      console.error("Receipt deleted but invoice revert failed:", error.message);
      failTo(`/admin/invoices/${receipt.invoice_id}`, 'Receipt deleted, but the invoice is still marked "paid". Change its status manually.');
    }
    revalidatePath(`/admin/invoices/${receipt.invoice_id}`);
  }

  revalidatePath("/admin/receipts");
  revalidatePath("/admin/invoices");
  redirect("/admin/receipts");
}
