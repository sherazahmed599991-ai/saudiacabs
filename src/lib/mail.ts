
import { clean, escapeHtml } from "@/lib/validation";

const RESEND_API_URL = "https://api.resend.com/emails";

function getApiKey() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("Missing RESEND_API_KEY environment variable");
  return key;
}

function getBookingFrom() {
  const from = process.env.BOOKING_FROM;
  if (!from) throw new Error("Missing BOOKING_FROM environment variable");
  return from;
}

function getInfoFrom() {
  const from = process.env.INFO_FROM;
  if (!from) throw new Error("Missing INFO_FROM environment variable");
  return from;
}

type EmailAttachment = {
  filename: string;
  content: string;
};

type EmailPayload = {
  from: string;
  to: string;
  subject: string;
  html: string;
  reply_to?: string;
  attachments?: EmailAttachment[];
};

async function sendEmail(payload: EmailPayload) {
  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getApiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Resend email failed (${response.status}): ${error}`);
  }

  return response.json();
}

// Older leads may contain a passenger count rather than a vehicle type.
const vehicleLabel = (value: string | null) =>
  value && /^\d+(\s*[-–+]\s*\d*)?$/.test(value.trim())
    ? "Passengers"
    : "Vehicle";

type BookingNotification = {
  fullName: string;
  phone: string;
  email: string | null;
  passengers: string | null;
  serviceType: string;
  travelDate: string | null;
  message: string | null;
};

export async function sendBookingNotificationEmail(
  booking: BookingNotification
) {
  const rows = [
    ["Name", escapeHtml(booking.fullName)],
    ["Phone", escapeHtml(booking.phone)],
    ["Email", escapeHtml(booking.email ?? "—")],
    ["Service", escapeHtml(booking.serviceType)],
    [
      vehicleLabel(booking.passengers),
      escapeHtml(booking.passengers ?? "—"),
    ],
    ["Travel Date", escapeHtml(booking.travelDate ?? "—")],
    [
      "Message",
      escapeHtml(booking.message ?? "—").replace(/\r?\n/g, "<br/>"),
    ],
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

  await sendEmail({
    from: getBookingFrom(),
    to: process.env.BOOKING_NOTIFY_TO || getBookingFrom(),
    ...(booking.email ? { reply_to: booking.email } : {}),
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

export async function sendBookingConfirmationEmail({
  to,
  fullName,
  serviceType,
  travelDate,
}: BookingConfirmation) {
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

  await sendEmail({
    from: getInfoFrom(),
    to,
    subject: "We've received your booking request — Saudia Cabs",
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

/** Sent by an admin pressing Confirm on a lead. */
export async function sendBookingConfirmedEmail({
  to,
  fullName,
  serviceType,
  travelDate,
  passengers,
}: BookingConfirmed) {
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

  await sendEmail({
    from: getInfoFrom(),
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

async function sendCustomerDocumentEmail({
  to,
  customerName,
  kind,
  number,
  pdf,
  intro,
}: CustomerDocumentEmail) {
  const html = `
    <p>Assalamu Alaikum ${escapeHtml(customerName)},</p>
    <p>${intro}</p>
    <p>Please find your ${kind.toLowerCase()} <strong>${escapeHtml(number)}</strong> attached as a PDF.</p>
    <p>If you have any questions, reply here or WhatsApp us at +966 59 894 7503.</p>
    <p>— Saudia Cabs</p>
  `;

  const safeNumber = number.replace(/[^A-Za-z0-9_-]/g, "");

  await sendEmail({
    from: getInfoFrom(),
    to,
    subject: `${kind} ${safeNumber} — Saudia Cabs`,
    html,
    attachments: [
      {
        filename: `${safeNumber}.pdf`,
        content: pdf.toString("base64"),
      },
    ],
  });
}

export function sendQuotationEmail(args: {
  to: string;
  customerName: string;
  number: string;
  pdf: Buffer;
}) {
  return sendCustomerDocumentEmail({
    ...args,
    kind: "Quotation",
    intro:
      "Thank you for your interest in Saudia Cabs. Here is your price quotation for the requested service.",
  });
}

export function sendInvoiceEmail(args: {
  to: string;
  customerName: string;
  number: string;
  pdf: Buffer;
}) {
  return sendCustomerDocumentEmail({
    ...args,
    kind: "Invoice",
    intro: "Here is your invoice for your Saudia Cabs booking.",
  });
}

export function sendReceiptEmail(args: {
  to: string;
  customerName: string;
  number: string;
  pdf: Buffer;
}) {
  return sendCustomerDocumentEmail({
    ...args,
    kind: "Receipt",
    intro: "Thank you for your payment. Here is your receipt.",
  });
}
