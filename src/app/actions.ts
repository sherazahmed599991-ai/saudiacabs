"use server";

import { after } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { sendBookingNotificationEmail, sendBookingConfirmationEmail } from "@/lib/mail";
import { checkRateLimitDurable, getClientIp } from "@/lib/rate-limit";
import { clean, isEmail } from "@/lib/validation";

export type BookingFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,24}$/;

// Short, non-sensitive reference shown to the visitor: the Postgres/PostgREST code, plus the column name when one is missing (PGRST204).
function refOf(error: { code?: string; message?: string }): string {
  const column = error.code === "PGRST204" ? error.message?.match(/'([a-z_]+)' column/)?.[1] : undefined;
  return column ? `${error.code}: ${column}` : error.code || "db";
}

export async function submitBookingRequest(
  _prevState: BookingFormState,
  formData: FormData
): Promise<BookingFormState> {
  // Arabic pages send lang=ar so the visitor gets the reply in their language.
  const ar = formData.get("lang") === "ar";
  const m = (en: string, arText: string) => (ar ? arText : en);

  // Honeypot: real users never see or fill this field. Pretend success so
  // bots get no signal to adapt to.
  if (clean(formData.get("website"), 100)) {
    return { status: "success", message: m("Thanks! We've received your request.", "شكرًا لك! لقد استلمنا طلبك.") };
  }

  const ip = await getClientIp();
  if (!(await checkRateLimitDurable(`booking:${ip}`, 5, 10 * 60_000))) {
    return { status: "error", message: m("Too many requests. Please wait a few minutes or contact us on WhatsApp.", "طلبات كثيرة جدًا. يرجى الانتظار بضع دقائق أو التواصل معنا عبر واتساب.") };
  }

  const fullName = clean(formData.get("fullName"), 100);
  const phone = clean(formData.get("phone"), 25);
  const email = clean(formData.get("email"), 254);
  const passengers = clean(formData.get("passengers"), 60);
  const serviceType = clean(formData.get("serviceType"), 100);
  const travelDate = clean(formData.get("travelDate"), 10);
  const count = (key: string) => clean(formData.get(key), 3);
  const passengerCount = count("passengerCount");
  const luggageCount = count("luggageCount");
  // The counts are saved at the top of the message, so no database change is
  // needed and they show in the admin, the CSV export and the alert email.
  const trip = [
    /^[1-9]\d{0,2}$/.test(passengerCount) ? `Passengers: ${passengerCount}` : "",
    /^\d{1,3}$/.test(luggageCount) ? `Luggage: ${luggageCount}` : "",
  ]
    .filter(Boolean)
    .join(" | ");
  const note = clean(formData.get("message"), 1900, false);
  const message = [trip, note].filter(Boolean).join("\n");

  if (!fullName || !phone || !serviceType) {
    return {
      status: "error",
      message: m("Please fill in your name, phone number, and service type.", "يرجى إدخال اسمك ورقم هاتفك ونوع الخدمة."),
    };
  }

  if (!PHONE_RE.test(phone)) {
    return { status: "error", message: m("Please enter a valid phone number.", "يرجى إدخال رقم هاتف صحيح.") };
  }

  if (email && !isEmail(email)) {
    return { status: "error", message: m("Please enter a valid email address.", "يرجى إدخال بريد إلكتروني صحيح.") };
  }

  if (travelDate && (!DATE_RE.test(travelDate) || Number.isNaN(Date.parse(travelDate)))) {
    return { status: "error", message: m("Please enter a valid travel date.", "يرجى إدخال تاريخ سفر صحيح.") };
  }

  try {
    const supabase = getSupabaseClient();

    const { error } = await supabase.from("booking_requests").insert({
      full_name: fullName,
      phone,
      email: email || null,
      passengers: passengers || null,
      service_type: serviceType,
      travel_date: travelDate || null,
      message: message || null,
    });

    if (error) {
      console.error("Supabase booking insert failed:", error.code, error.message);
      return {
        status: "error",
        message: m(`Something went wrong sending your request. Please try WhatsApp instead. (ref: ${refOf(error)})`, `حدث خطأ أثناء إرسال طلبك. يرجى المحاولة عبر واتساب. (المرجع: ${refOf(error)})`),
      };
    }
  } catch (err) {
    console.error("Booking request failed:", err);
    return {
      status: "error",
      message: m("Something went wrong sending your request. Please try WhatsApp instead. (ref: server)", "حدث خطأ أثناء إرسال طلبك. يرجى المحاولة عبر واتساب. (المرجع: server)"),
    };
  }

  // Booking is already saved in Supabase at this point. The emails are sent after
  // the visitor has their reply, so retries never slow the form or fail it.
  after(async () => {
    try {
      await sendBookingNotificationEmail({
        fullName,
        phone,
        email: email || null,
        passengers: passengers || null,
        serviceType,
        travelDate: travelDate || null,
        message: message || null,
      });
    } catch (err) {
      console.error("Booking notification email failed (the lead is saved in Admin Leads):", err);
    }

    // Cap confirmation mail per recipient so the form can't be used to spam a
    // third party's inbox from many IPs.
    if (email && (await checkRateLimitDurable(`booking-confirm:${email.toLowerCase()}`, 2, 24 * 60 * 60_000))) {
      try {
        await sendBookingConfirmationEmail({ to: email, fullName, serviceType, travelDate: travelDate || null });
      } catch (err) {
        console.error("Booking confirmation email failed:", err);
      }
    }
  });

  return {
    status: "success",
    message: email
      ? m("Thanks! We've received your booking request. It is not confirmed yet: your booking is confirmed only after we approve it. We've emailed you a copy and will follow up on WhatsApp.", "شكرًا لك! استلمنا طلب الحجز. الحجز غير مؤكد بعد، ولا يصبح مؤكدًا إلا بعد موافقتنا عليه. أرسلنا لك نسخة بالبريد الإلكتروني وسنتواصل معك عبر واتساب.")
      : m("Thanks! We've received your booking request. It is not confirmed yet: your booking is confirmed only after we approve it. We'll follow up on WhatsApp.", "شكرًا لك! استلمنا طلب الحجز. الحجز غير مؤكد بعد، ولا يصبح مؤكدًا إلا بعد موافقتنا عليه. سنتواصل معك عبر واتساب."),
  };
}
