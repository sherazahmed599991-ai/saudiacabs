import { CheckCircle2, XCircle } from "lucide-react";

/**
 * Shows which server settings are present (never their values), so a missing
 * Vercel environment variable is visible instead of silently breaking email.
 */
export default function SetupCheck() {
  const has = (name: string) => Boolean(process.env[name]?.trim());

  const checks: { label: string; ok: boolean; fix: string }[] = [
    { label: "Admin login list (ADMIN_EMAILS)", ok: has("ADMIN_EMAILS"), fix: "Set ADMIN_EMAILS in Vercel to your admin email(s)." },
    { label: "Supabase connection", ok: has("NEXT_PUBLIC_SUPABASE_URL") && has("NEXT_PUBLIC_SUPABASE_ANON_KEY"), fix: "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY." },
    { label: "New-booking alert emails", ok: has("RESEND_API_KEY") && has("BOOKING_FROM"), fix: "Set RESEND_API_KEY and BOOKING_FROM." },
    // Mail for the site's own domain does not reach an ordinary inbox, so the alert needs an outside address.
    { label: "Booking alert recipient (BOOKING_NOTIFY_TO)", ok: has("BOOKING_NOTIFY_TO") && !/@saudiacabs\.com/i.test(process.env.BOOKING_NOTIFY_TO!), fix: "Set BOOKING_NOTIFY_TO to an inbox you read, such as your Gmail address." },
    { label: "Customer emails (quotes, invoices, confirmations)", ok: has("RESEND_API_KEY") && has("INFO_FROM"), fix: "Set RESEND_API_KEY and INFO_FROM." },
    { label: "Daily keep-alive (CRON_SECRET)", ok: has("CRON_SECRET"), fix: "Set CRON_SECRET so the Supabase keep-alive job is allowed to run." },
  ];

  const missing = checks.filter((c) => !c.ok);
  if (missing.length === 0) return null; // everything is set: stay out of the way

  return (
    <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
      <div className="mb-2 font-semibold">Setup check: {missing.length} setting{missing.length > 1 ? "s" : ""} missing</div>
      <ul className="grid gap-1.5">
        {checks.map((c) => (
          <li key={c.label} className="flex items-start gap-2">
            {c.ok ? <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-700" /> : <XCircle size={16} className="mt-0.5 shrink-0 text-red-600" />}
            <span>
              {c.label}
              {!c.ok && <span className="block text-xs text-amber-800">{c.fix} Then redeploy on Vercel.</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
