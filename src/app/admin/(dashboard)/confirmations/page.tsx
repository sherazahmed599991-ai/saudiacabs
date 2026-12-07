import { createSupabaseServerClient } from "@/lib/supabase/server";
import { oneOf, safeSearchTerm } from "@/lib/validation";
import { parsePage, pageRange } from "@/lib/pagination";
import Pagination from "@/components/admin/Pagination";
import ErrorBanner from "@/components/admin/ErrorBanner";
import SubmitButton from "@/components/admin/SubmitButton";
import type { BookingRequest } from "@/lib/types";
import { MessageCircle, Mail } from "lucide-react";
import { markCompleted, resendConfirmation } from "./actions";
import Link from "next/link";
import StatusBadge from "@/components/admin/StatusBadge";
import { formatDate, todayInRiyadh, vehicleLabel, waNumber } from "@/lib/format";

export const metadata = { title: "Booking Confirmations — Admin", robots: { index: false, follow: false } };

const VIEWS = [
  { key: "upcoming", label: "Upcoming" },
  { key: "past", label: "Past, not closed" },
  { key: "completed", label: "Completed" },
] as const;

function whatsappHref(b: BookingRequest) {
  const lines = [
    `Assalamu Alaikum ${b.full_name},`,
    `Your Saudia Cabs booking is confirmed.`,
    `Service: ${b.service_type}`,
    `Travel date: ${b.travel_date ?? "to be confirmed"}`,
    b.passengers ? `${vehicleLabel(b.passengers)}: ${b.passengers}` : "",
    `We will send the driver and vehicle details before your trip.`,
  ].filter(Boolean);
  return `https://wa.me/${waNumber(b.phone)}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default async function ConfirmationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; view?: string; page?: string; error?: string; notice?: string }>;
}) {
  const { q: rawQ, view: rawView, page: rawPage, error: actionError, notice } = await searchParams;
  const q = safeSearchTerm(rawQ);
  const view = oneOf(rawView ?? "", VIEWS.map((v) => v.key)) ?? "upcoming";
  const today = todayInRiyadh();
  const page = parsePage(rawPage);
  const [from, to] = pageRange(page);

  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("booking_requests")
    .select("*", { count: "exact" })
    .eq("status", view === "completed" ? "completed" : "booked")
    // Next trip first; history newest first.
    .order("travel_date", { ascending: view === "upcoming", nullsFirst: false })
    .order("created_at", { ascending: false });
  if (view === "past") query = query.lt("travel_date", today);
  if (view === "upcoming") query = query.or(`travel_date.gte.${today},travel_date.is.null`);
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%`);

  const { data, count, error: queryError } = await query.range(from, to);
  const total = count ?? 0;
  const bookings = (data ?? []) as BookingRequest[];

  return (
    <div>
      <ErrorBanner message={actionError ?? (queryError ? "Could not load bookings. Reload to try again." : undefined)} notice={notice} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">
          Booking Confirmations <span className="text-base font-normal text-muted">({total})</span>
        </h1>
        <p className="text-sm text-muted">Confirm new requests from the Leads page. Mark trips completed once they are done.</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {VIEWS.map((v) => (
          <Link
            key={v.key}
            href={`/admin/confirmations/?view=${v.key}`}
            aria-current={view === v.key ? "page" : undefined}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              view === v.key ? "border-primary bg-primary/10 text-primary-dark" : "border-border bg-white text-muted hover:bg-surface"
            }`}
          >
            {v.label}
          </Link>
        ))}
      </div>

      <form className="mb-4 flex flex-wrap gap-3">
        <input type="hidden" name="view" value={view} />
        <input
          type="text"
          name="q"
          aria-label="Search name or phone"
          defaultValue={q}
          placeholder="Search name or phone..."
          className="w-64 rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-primary"
        />
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white">
          Search
        </button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-border bg-white">
        {bookings.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">No trips in this view.</p>
        ) : (
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-left text-xs uppercase text-muted">
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Travel Date</th>
                <th className="px-5 py-3 font-medium">Vehicle</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <div className="font-medium text-foreground">{b.full_name}</div>
                    <div className="text-xs text-muted">{b.phone}</div>
                    <div className="text-xs text-muted">{b.email ?? "No email"}</div>
                  </td>
                  <td className="px-5 py-3 text-muted">{b.service_type}</td>
                  <td className="px-5 py-3 text-muted">{b.travel_date ? formatDate(b.travel_date) : "—"}</td>
                  <td className="px-5 py-3 text-muted">{b.passengers ?? "—"}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <a
                        href={whatsappHref(b)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-medium text-primary"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                      {b.status === "booked" && (
                        <form action={markCompleted.bind(null, b.id)}>
                          <SubmitButton pendingText="Saving..." className="text-xs font-medium text-green-700 disabled:opacity-60">
                            Mark completed
                          </SubmitButton>
                        </form>
                      )}
                      {b.email && (
                        <form action={resendConfirmation.bind(null, b.id)}>
                          <SubmitButton
                            pendingText="Sending..."
                            className="flex items-center gap-1 text-xs font-medium text-primary disabled:opacity-60"
                          >
                            <Mail size={14} /> Resend email
                          </SubmitButton>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Pagination page={page} total={total} basePath="/admin/confirmations/" params={{ q, view }} />
    </div>
  );
}
