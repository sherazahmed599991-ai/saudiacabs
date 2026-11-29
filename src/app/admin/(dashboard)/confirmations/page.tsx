import { createSupabaseServerClient } from "@/lib/supabase/server";
import { oneOf, safeSearchTerm } from "@/lib/validation";
import { parsePage, pageRange } from "@/lib/pagination";
import Pagination from "@/components/admin/Pagination";
import ErrorBanner from "@/components/admin/ErrorBanner";
import SubmitButton from "@/components/admin/SubmitButton";
import type { BookingRequest } from "@/lib/types";
import { MessageCircle, Mail } from "lucide-react";
import { resendConfirmation } from "./actions";

export const metadata = { title: "Booking Confirmations — Admin", robots: { index: false, follow: false } };

const STATUSES = ["booked", "completed"] as const;

function whatsappHref(b: BookingRequest) {
  const lines = [
    `Assalamu Alaikum ${b.full_name},`,
    `Your Saudia Cabs booking is confirmed.`,
    `Service: ${b.service_type}`,
    `Travel date: ${b.travel_date ?? "to be confirmed"}`,
    b.passengers ? `Passengers: ${b.passengers}` : "",
    `We will send the driver and vehicle details before your trip.`,
  ].filter(Boolean);
  return `https://wa.me/${b.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default async function ConfirmationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string; error?: string; notice?: string }>;
}) {
  const { q: rawQ, status: rawStatus, page: rawPage, error: actionError, notice } = await searchParams;
  const q = safeSearchTerm(rawQ);
  const status = oneOf(rawStatus ?? "", STATUSES);
  const page = parsePage(rawPage);
  const [from, to] = pageRange(page);

  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("booking_requests")
    .select("*", { count: "exact" })
    .in("status", status ? [status] : [...STATUSES])
    .order("travel_date", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%`);

  const { data, count } = await query.range(from, to);
  const total = count ?? 0;
  const bookings = (data ?? []) as BookingRequest[];

  return (
    <div>
      <ErrorBanner message={actionError} notice={notice} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">
          Booking Confirmations <span className="text-base font-normal text-muted">({total})</span>
        </h1>
        <p className="text-sm text-muted">Confirmed trips, soonest first. Confirm new requests from the Leads page.</p>
      </div>

      <form className="mb-4 flex flex-wrap gap-3">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search name or phone..."
          className="w-64 rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-primary"
        />
        <select name="status" defaultValue={status ?? ""} className="rounded-md border border-border px-3 py-2 text-sm text-foreground">
          <option value="">Booked and completed</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white">
          Filter
        </button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-border bg-white">
        {bookings.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">No confirmed bookings yet.</p>
        ) : (
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-left text-xs uppercase text-muted">
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Travel Date</th>
                <th className="px-5 py-3 font-medium">Passengers</th>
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
                  <td className="px-5 py-3 text-muted">{b.travel_date ?? "—"}</td>
                  <td className="px-5 py-3 text-muted">{b.passengers ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        b.status === "completed" ? "bg-surface text-muted" : "bg-green-50 text-green-700"
                      }`}
                    >
                      {b.status}
                    </span>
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

      <Pagination page={page} total={total} basePath="/admin/confirmations/" params={{ q, status: status ?? undefined }} />
    </div>
  );
}
