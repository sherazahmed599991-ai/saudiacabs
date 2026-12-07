"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { failTo, noticeTo } from "@/lib/action-error";
import { sendBookingConfirmedEmail } from "@/lib/mail";
import { isUuid } from "@/lib/validation";

const BASE = "/admin/confirmations";

/** Closes a trip that has taken place. */
export async function markCompleted(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo(BASE, "Invalid booking.");

  const { data, error } = await supabase.from("booking_requests").update({ status: "completed" }).eq("id", id).eq("status", "booked").select("id");
  if (error || !data?.length) failTo(BASE, "Could not mark the trip as completed.");

  revalidatePath("/admin");
  noticeTo(BASE, "Trip marked as completed.");
}

/** Re-sends the confirmation email for an already confirmed booking. */
export async function resendConfirmation(id: string) {
  const { supabase } = await requireAdmin();
  if (!isUuid(id)) failTo(BASE, "Invalid booking.");

  const { data: booking } = await supabase.from("booking_requests").select("*").eq("id", id).single();
  if (!booking) failTo(BASE, "Booking not found.");
  if (booking.status !== "booked" && booking.status !== "completed") {
    failTo(BASE, "Only confirmed bookings can be re-sent.");
  }
  if (!booking.email) failTo(BASE, `${booking.full_name} has no email on file. Use WhatsApp instead.`);

  let failed = false;
  try {
    await sendBookingConfirmedEmail({
      to: booking.email,
      fullName: booking.full_name,
      serviceType: booking.service_type,
      travelDate: booking.travel_date,
      passengers: booking.passengers,
    });
  } catch (err) {
    console.error("Resend confirmation failed:", err);
    failed = true;
  }
  if (failed) failTo(BASE, "The email could not be sent. Check the Resend settings and try again.");

  noticeTo(BASE, `Confirmation re-sent to ${booking.email}.`);
}
