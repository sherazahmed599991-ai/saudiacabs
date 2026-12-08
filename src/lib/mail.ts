
import { createHash } from "node:crypto";
import { escapeHtml } from "@/lib/validation";
import { vehicleLabel } from "@/lib/format";
import { getAdminAllowlist } from "@/lib/admin-allowlist";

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
  to: string | string[];
  subject: string;
  html: string;
  reply_to?: string;
  attachments?: EmailAttachment[];
};

// Waits before the 2nd and 3rd attempt.
const RETRY_DELAYS_MS = [1_000, 5_000];

// With an idempotency key, Resend delivers the same message only once (for 24h),
// so retrying or a double submit cannot send duplicates. Only keyed sends retry.
async function sendEmail(payload: EmailPayload, idempotencyKey?: string) {
  const attempts = idempotencyKey ? RETRY_DELAYS_MS.length + 1 : 1;

  for (let attempt = 1; ; attempt++) {
    let failure: Error;
    let retryable = true;

    try {
      const response = await fetch(RESEND_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${getApiKey()}`,
          "Content-Type": "application/json",
          ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
        },
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      if (response.ok) return response.json();

      retryable = response.status === 409 || response.status === 429 || response.status >= 500;
      failure = new Error(`Resend email failed (${response.status}): ${await response.text()}`);
    } catch (err) {
      failure = err instanceof Error ? err : new Error(String(err));
    }

    if (!retryable || attempt >= attempts) throw failure;
    console.warn(`Email attempt ${attempt} of ${attempts} failed, retrying: ${failure.message}`);
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt - 1]));
  }
}

/** Same content gives the same key. */
function emailKey(kind: string, content: object) {
  return `${kind}-${createHash("sha256").update(JSON.stringify(content)).digest("hex")}`;
}

type BookingNotification = {
  fullName: string;
  phone: string;
  email: string | null;
  passengers: string | null;
  serviceType: string;
  travelDate: string | null;
  message: string | null;
};

// Both booking forms save the trip details as labelled lines inside the message.
const DETAIL_LINE = /^(Passengers|Luggage|Pickup|Destination|Pickup time|Flight): *(.*)$/;

function splitMessage(message: string | null) {
  const details: Record<string, string> = {};
  const notes: string[] = [];
  for (const line of (message ?? "").split(/\r?\n/)) {
    // The first line may hold two details: "Passengers: 3 | Luggage: 2".
    const parts = /^(Passengers|Luggage): \d+( \| Luggage: \d+)?$/.test(line) ? line.split(" | ") : [line];
    for (const part of parts) {
      const match = DETAIL_LINE.exec(part);
      if (match && !(match[1] in details)) details[match[1]] = match[2];
      else if (part) notes.push(part);
    }
  }
  return { details, notes: notes.join("\n") };
}

// The alert must never be addressed to its own sender: no inbox receives that.
// Without a usable BOOKING_NOTIFY_TO it goes to the admin login address(es).
function notificationRecipients() {
  const from = getBookingFrom();
  const sender = (/<([^>]+)>/.exec(from)?.[1] ?? from).trim().toLowerCase();

  const configured = (process.env.BOOKING_NOTIFY_TO ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter((address) => address && address.toLowerCase() !== sender);
  if (configured.length) {
    console.info("Booking alert recipient taken from BOOKING_NOTIFY_TO");
    return configured;
  }

  const admins = getAdminAllowlist().filter((address) => address !== sender);
  if (!admins.length) throw new Error("No booking alert recipient: set BOOKING_NOTIFY_TO");
  console.warn(
    `BOOKING_NOTIFY_TO is ${process.env.BOOKING_NOTIFY_TO?.trim() ? "set to the sender address" : "not set"}; booking alert sent to ADMIN_EMAILS instead`
  );
  return admins;
}

export async function sendBookingNotificationEmail(
  booking: BookingNotification
) {
  const { details, notes } = splitMessage(booking.message);
  const rows: [string, string | null | undefined][] = [
    ["Name", booking.fullName],
    ["Phone", booking.phone],
    ["Email", booking.email],
    ["Service type", booking.serviceType],
    ["Pickup location", details["Pickup"]],
    ["Destination", details["Destination"]],
    ["Travel date", booking.travelDate],
    ["Pickup time", details["Pickup time"]],
    ["Passengers", details["Passengers"]],
    ["Luggage", details["Luggage"]],
    [vehicleLabel(booking.passengers), booking.passengers],
    ["Flight number", details["Flight"]],
    ["Notes", notes],
  ];

  const html = `
    <h2>New Booking Request — Saudia Cabs</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:600;border:1px solid #E3E8EE">${label}</td><td style="border:1px solid #E3E8EE">${escapeHtml(value || "—").replace(/\r?\n/g, "<br/>")}</td></tr>`
        )
        .join("")}
    </table>
    <p>This request is also saved in Admin Leads.</p>
  `;

  const to = notificationRecipients();

  const result = await sendEmail(
    {
      from: getBookingFrom(),
      to,
      ...(booking.email ? { reply_to: booking.email } : {}),
      subject: "NEW BOOKING REQUEST – SAUDIA CABS",
      html,
    },
    emailKey("booking-alert", { to, booking })
  );
  // The Resend id lets a delivery be traced in the Resend dashboard.
  console.info(`Booking notification accepted by Resend: ${result?.id}`);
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
    <p>Thank you for your booking request with Saudia Cabs. We've received the details below and will follow up on WhatsApp.</p>
    <p><strong>This is a booking request only. Your booking is not confirmed until we approve it.</strong></p>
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
  }, emailKey("booking-copy", { to, serviceType, travelDate }));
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
