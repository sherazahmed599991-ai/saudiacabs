import { redirect } from "next/navigation";

/**
 * Server actions used as <form action> can't return a value, and thrown
 * errors are masked in production. Redirect back to the page with the
 * message in ?error= instead; pages render it with <ErrorBanner>.
 * Call outside try/catch (redirect works by throwing).
 */
export function failTo(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message.slice(0, 200))}`);
}

/** Same as failTo but for a success message (?notice=). */
export function noticeTo(path: string, message: string): never {
  redirect(`${path}?notice=${encodeURIComponent(message.slice(0, 200))}`);
}

/** Allowed status moves. Anything not listed is rejected. */
export const INVOICE_TRANSITIONS: Record<string, readonly string[]> = {
  draft: ["sent", "cancelled"],
  sent: ["draft", "cancelled"],
  cancelled: ["draft"],
  paid: [], // only via receipt deletion
};

export const QUOTATION_TRANSITIONS: Record<string, readonly string[]> = {
  draft: ["sent", "expired"],
  sent: ["draft", "accepted", "declined", "expired"],
  accepted: ["sent", "declined"],
  declined: ["sent", "draft"],
  expired: ["draft", "sent"],
};
