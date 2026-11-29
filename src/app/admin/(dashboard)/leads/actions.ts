"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { failTo, noticeTo } from "@/lib/action-error";
import { sendBookingConfirmedEmail } from "@/lib/mail";
import { BOOKING_STATUSES, clean, isEmail, isUuid, oneOf } from "@/lib/validation";

export async function updateBookingStatus(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();
  const status = oneOf(String(formData.get("status") ?? ""), BOOKING_STATUSES);
  if (!isUuid(id) || !status) return;

  const { error } = await supabase.from("booking_requests").update({ status }).eq("id", id);
  if (error) {
    console.error("Failed to update booking status:", error.message);
    failTo("/admin/leads", "Could not update the booking status.");
  }

  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

export type BookingEditState = { status: "idle" | "success" | "error"; message: string };

export async function updateBooking(id: string, _prevState: BookingEditState, formData: FormData): Promise<BookingEditState> {
  const { supabase } = await requireAdmin();

  const fullName = clean(formData.get("fullName"), 100);
  const phone = clean(formData.get("phone"), 25);
  const email = clean(formData.get("email"), 254);
  const passengers = clean(formData.get("passengers"), 60);
  const serviceType = clean(formData.get("serviceType"), 100);
  const travelDate = clean(formData.get("travelDate"), 10);
  const message = clean(formData.get("message"), 2000, false);

  if (!isUuid(id)) return { status: "error", message: "Invalid booking." };
  if (!fullName || !phone || !serviceType) {
    return { status: "error", message: "Name, phone and service type are required." };
  }
  if (travelDate && (!/^\d{4}-\d{2}-\d{2}$/.test(travelDate) || Number.isNaN(Date.parse(travelDate)))) {
    return { status: "error", message: "Please enter a valid travel date." };
  }

  if (email && !isEmail(email)) return { status: "error", message: "Please enter a valid email address." };

  const { error } = await supabase
    .from("booking_requests")
    .update({
      full_name: fullName,
      phone,
      email: email || null,
      passengers: passengers || null,
      service_type: serviceType,
      travel_date: travelDate || null,
      message: message || null,
    })
    .eq("id", id);

  if (error) {
    console.error("Failed to update booking:", error.message);
    return { status: "error", message: "Something went wrong saving the booking." };
  }

  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  return { status: "success", message: "" };
}

export async function deleteBooking(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) return;

  // .select() returns the deleted rows. With row-level security and no DELETE
  // policy, Postgres deletes nothing and reports no error, so check the count.
  const { data, error } = await supabase.from("booking_requests").delete().eq("id", id).select("id");
  if (error) {
    console.error("Failed to delete booking:", error.message);
    failTo("/admin/leads", "Could not delete the booking.");
  }
  if (!data || data.length === 0) {
    failTo("/admin/leads", "Nothing was deleted. Run supabase/005 or 006 so admins have delete permission.");
  }

  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

const CONFIRMABLE = ["new", "contacted", "quoted"];

/** Marks a lead as booked and emails the customer a confirmation (if they gave an email). */
export async function confirmBooking(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo("/admin/leads", "Invalid booking.");

  const { data: booking } = await supabase.from("booking_requests").select("*").eq("id", id).single();
  if (!booking) failTo("/admin/leads", "Booking not found.");
  if (!CONFIRMABLE.includes(booking.status)) {
    failTo("/admin/leads", `A booking that is "${booking.status}" can't be confirmed.`);
  }

  const { error } = await supabase.from("booking_requests").update({ status: "booked" }).eq("id", id);
  if (error) {
    console.error("Failed to confirm booking:", error.message);
    failTo("/admin/leads", "Could not confirm the booking.");
  }

  revalidatePath("/admin/leads");
  revalidatePath("/admin");

  if (!booking.email) {
    noticeTo("/admin/leads", `${booking.full_name} is booked. No email on file, so confirm on WhatsApp.`);
  }

  let emailFailed = false;
  try {
    await sendBookingConfirmedEmail({
      to: booking.email,
      fullName: booking.full_name,
      serviceType: booking.service_type,
      travelDate: booking.travel_date,
      passengers: booking.passengers,
    });
  } catch (err) {
    console.error("Booking confirmation email failed:", err);
    emailFailed = true;
  }
  if (emailFailed) failTo("/admin/leads", `${booking.full_name} is booked, but the confirmation email failed to send.`);

  noticeTo("/admin/leads", `Confirmed. Email sent to ${booking.email}.`);
}
