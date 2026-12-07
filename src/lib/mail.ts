import nodemailer from "nodemailer";
import { clean, escapeHtml } from "@/lib/validation";

/**
 * Sends via ImprovMX SMTP. ImprovMX ties SMTP credentials to a specific
 * alias, so there are two separate transports: the "booking" alias for
 * internal new-booking notifications, and the "info" alias as the outgoing
 * identity for customer-facing documents.
 *
 * Everything interpolated into HTML goes through escapeHtml — booking
 * fields come from an unauthenticated public form.
 */

// When RESEND_API_KEY is set it wins over any older SMTP_* / *_SMTP_USER / *_SMTP_PASS values left over from Gmail or ImprovMX.
const SMTP_HOST = process.env.RESEND_API_KEY ? "smtp.resend.com" : process.env.SMTP_HOST || "smtp.improvmx.com";

// The visible sender. With ImprovMX/Gmail the SMTP login is itself the address, so it is
// the default. With Resend the SMTP login is the word "resend" (the password is the API
// key), so set BOOKING_FROM / INFO_FROM to an address on your verified domain.
// RESEND_API_KEY alone is enough: it becomes the SMTP password and the login is "resend".
const RESEND_KEY = process.env.RESEND_API_KEY;
const bookingFrom = () => process.env.BOOKING_FROM || (RESEND_KEY ? undefined : process.env.BOOKING_SMTP_USER);
const infoFrom = () => process.env.INFO_FROM || (RESEND_KEY ? undefined : process.env.INFO_SMTP_USER);
const smtpUser = (v: string | undefined) => (RESEND_KEY ? "resend" : v);
const smtpPass = (v: string | undefined) => RESEND_KEY || v;
const SMTP_PORT = process.env.RESEND_API_KEY ? 587 : Number(process.env.SMTP_PORT || 587);

function createTransport(user: string | undefined, pass: string | undefined) {
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    requireTLS: SMTP_PORT !== 465,
    auth: { user, pass },
  });
}

// Created lazily so a missing env var fails the one send that needs it, not
// module import (which would break every page importing this file).
let bookingTransport: ReturnType<typeof createTransport> | undefined;
let infoTransport: ReturnType<typeof createTransport> | undefined;
const getBookingTransport = () =>
  (bookingTransport ??= createTransport(smtpUser(process.env.BOOKING_SMTP_USER), smtpPass(process.env.BOOKING_SMTP_PASS)));
const getInfoTransport = () =>
  (infoTransport ??= createTransport(smtpUser(process.env.INFO_SMTP_USER), smtpPass(process.env.INFO_SMTP_PASS)));

// The "passengers" column now stores the chosen vehicle type; older leads hold a passenger count.
const vehicleLabel = (value: string | null) => (value && /^\d+(\s*[-–+]\s*\d*)?$/.test(value.trim()) ? "Passengers" : "Vehicle");

type BookingNotification = {
  fullName: string;
  phone: string;
  email: string | null;
  passengers: string | null;
  serviceType: string;
  travelDate: string | null;
  message: string | null;
};

export async function sendBookingNotificationEmail(booking: BookingNotification) {
  const user = bookingFrom();
  const to = process.env.BOOKING_NOTIFY_TO || user;
  const transport = getBookingTransport();

  if (!transport || !user || !to) {
    throw new Error("Missing BOOKING_SMTP_USER/BOOKING_SMTP_PASS environment variables");
  }

  const rows = [
    ["Name", escapeHtml(booking.fullName)],
    ["Phone", escapeHtml(booking.phone)],
    ["Email", escapeHtml(booking.email ?? "—")],
    ["Service", escapeHtml(booking.serviceType)],
    [vehicleLabel(booking.passengers), escapeHtml(booking.passengers ?? "—")],
    ["Travel Date", escapeHtml(booking.travelDate ?? "—")],
    ["Message", escapeHtml(booking.message ?? "—").replace(/\r?\n/g, "<br/>")],
  ];

  const html = `
    <h2>New Booking Request — Saudia Cabs</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:600;border:1px solid #E3E8EE">${label}</td><td style="border:1px solid #E3E8EE">${value}</td></tr>`
        )
        .join("")}
    </table>
  `;

  await transport.sendMail({
    from: `Saudia Cabs <${user}>`,
    to,
    // "Reply" in the inbox answers the customer directly.
    ...(booking.email ? { replyTo: booking.email } : {}),
    subject: `New Booking Request from ${clean(booking.fullName, 80)}`,
    html,
  });
}

type BookingConfirmation = {
  to: string;
  fullName: string;
  serviceType: string;
  travelDate: string | null;
};

export async function sendBookingConfirmationEmail({ to, fullName, serviceType, travelDate }: BookingConfirmation) {
  const user = infoFrom();
  const transport = getInfoTransport();

  if (!transport || !user) {
    throw new Error("Missing INFO_SMTP_USER/INFO_SMTP_PASS environment variables");
  }

  const html = `
    <p>Assalamu Alaikum ${escapeHtml(fullName)},</p>
    <p>Thank you for your booking request with Saudia Cabs. We've received the details below and will confirm your trip on WhatsApp within minutes:</p>
    <table cellpadding="6" style="border-collapse:collapse">
      <tr><td style="font-weight:600;border:1px solid #E3E8EE">Service</td><td style="border:1px solid #E3E8EE">${escapeHtml(serviceType)}</td></tr>
      <tr><td style="font-weight:600;border:1px solid #E3E8EE">Travel Date</td><td style="border:1px solid #E3E8EE">${escapeHtml(travelDate ?? "To be confirmed")}</td></tr>
    </table>
    <p>If you need to reach us sooner, WhatsApp us anytime at +966 59 894 7503.</p>
    <p>— Saudia Cabs</p>
  `;

  await transport.sendMail({
    from: `Saudia Cabs <${user}>`,
    to,
    subject: `We've received your booking request — Saudia Cabs`,
    html,
  });
}

type BookingConfirmed = {
  to: string;
  fullName: string;
  serviceType: string;
  travelDate: string | null;
  passengers: string | null;
};

/** Sent by an admin pressing "Confirm" on a lead: the trip is now booked. */
export async function sendBookingConfirmedEmail({ to, fullName, serviceType, travelDate, passengers }: BookingConfirmed) {
  const user = infoFrom();
  const transport = getInfoTransport();

  if (!transport || !user) {
    throw new Error("Missing INFO_SMTP_USER/INFO_SMTP_PASS environment variables");
  }

  const cell = "border:1px solid #E3E8EE";
  const html = `
    <p>Assalamu Alaikum ${escapeHtml(fullName)},</p>
    <p>Your booking with Saudia Cabs is <strong>confirmed</strong>. Here are the details:</p>
    <table cellpadding="6" style="border-collapse:collapse">
      <tr><td style="font-weight:600;${cell}">Service</td><td style="${cell}">${escapeHtml(serviceType)}</td></tr>
      <tr><td style="font-weight:600;${cell}">Travel Date</td><td style="${cell}">${escapeHtml(travelDate ?? "To be confirmed")}</td></tr>
      <tr><td style="font-weight:600;${cell}">${vehicleLabel(passengers)}</td><td style="${cell}">${escapeHtml(passengers ?? "—")}</td></tr>
    </table>
    <p>We will message you the driver and vehicle details on WhatsApp before your trip. You can also reach us anytime at +966 59 894 7503.</p>
    <p>— Saudia Cabs</p>
  `;

  await transport.sendMail({
    from: `Saudia Cabs <${user}>`,
    to,
    subject: "Your booking is confirmed — Saudia Cabs",
    html,
  });
}

type CustomerDocumentEmail = {
  to: string;
  customerName: string;
  kind: "Quotation" | "Invoice" | "Receipt";
  number: string;
  pdf: Buffer;
  intro: string;
};

async function sendCustomerDocumentEmail({ to, customerName, kind, number, pdf, intro }: CustomerDocumentEmail) {
  const user = infoFrom();
  const transport = getInfoTransport();

  if (!transport || !user) {
    throw new Error("Missing INFO_SMTP_USER/INFO_SMTP_PASS environment variables");
  }

  const html = `
    <p>Assalamu Alaikum ${escapeHtml(customerName)},</p>
    <p>${intro}</p>
    <p>Please find your ${kind.toLowerCase()} <strong>${escapeHtml(number)}</strong> attached as a PDF.</p>
    <p>If you have any questions, reply here or WhatsApp us at +966 59 894 7503.</p>
    <p>— Saudia Cabs</p>
  `;

  const safeNumber = number.replace(/[^A-Za-z0-9_-]/g, "");

  await transport.sendMail({
    from: `Saudia Cabs <${user}>`,
    to,
    subject: `${kind} ${safeNumber} — Saudia Cabs`,
    html,
    attachments: [{ filename: `${safeNumber}.pdf`, content: pdf }],
  });
}

export function sendQuotationEmail(args: { to: string; customerName: string; number: string; pdf: Buffer }) {
  return sendCustomerDocumentEmail({
    ...args,
    kind: "Quotation",
    intro: "Thank you for your interest in Saudia Cabs. Here is your price quotation for the requested service.",
  });
}

export function sendInvoiceEmail(args: { to: string; customerName: string; number: string; pdf: Buffer }) {
  return sendCustomerDocumentEmail({
    ...args,
    kind: "Invoice",
    intro: "Here is your invoice for your Saudia Cabs booking.",
  });
}

export function sendReceiptEmail(args: { to: string; customerName: string; number: string; pdf: Buffer }) {
  return sendCustomerDocumentEmail({
    ...args,
    kind: "Receipt",
    intro: "Thank you for your payment. Here is your receipt.",
  });
}
