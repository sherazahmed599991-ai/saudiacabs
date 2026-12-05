import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeSearchTerm } from "@/lib/validation";
import { parsePage, pageRange } from "@/lib/pagination";
import Pagination from "@/components/admin/Pagination";
import type { BookingRequest } from "@/lib/types";
import Link from "next/link";
import { Download } from "lucide-react";
import BookingRow from "./BookingRow";
import ErrorBanner from "@/components/admin/ErrorBanner";

export const metadata = { title: "Leads — Admin", robots: { index: false, follow: false } };

const statuses = ["new", "contacted", "quoted", "booked", "completed", "cancelled"];

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string; error?: string; notice?: string }>;
}) {
  const { q: rawQ, status, page: rawPage, error: actionError, notice } = await searchParams;
  const q = safeSearchTerm(rawQ);
  const page = parsePage(rawPage);
  const [from, to] = pageRange(page);

  const supabase = await createSupabaseServerClient();
  let query = supabase.from("booking_requests").select("*", { count: "exact" }).order("created_at", { ascending: false });

  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,service_type.ilike.%${q}%,passengers.ilike.%${q}%`);
  if (status) query = query.eq("status", status);

  const countFor = (s: string) => supabase.from("booking_requests").select("id", { count: "exact", head: true }).eq("status", s);

  const [{ data, count, error: queryError }, { data: isAdminInDb, error: adminCheckError }, userResult, ...statusCounts] = await Promise.all([
    query.range(from, to),
    // The database decides what you may see (row-level security). This asks it
    // whether your login is on the admin_users list, so a missing row is
    // reported instead of the page just looking empty.
    supabase.rpc("is_admin"),
    supabase.auth.getUser(),
    ...statuses.map(countFor),
  ]);
  const counts = Object.fromEntries(statuses.map((s, i) => [s, statusCounts[i].count ?? 0]));
  const allCount = statuses.reduce((n, s) => n + (counts[s] ?? 0), 0);
  const loginEmail = userResult.data.user?.email ?? "your admin email";
  const nowMs = new Date().getTime();
  const total = count ?? 0;
  const bookings = (data ?? []) as BookingRequest[];

  return (
    <div>
      <ErrorBanner message={actionError} notice={notice} />
      {adminCheckError ? (
        <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <strong>Database setup missing.</strong> The <code>is_admin()</code> function was not found, so leads are hidden. Run{" "}
          <code>supabase/008_booking_requests_full.sql</code> in the Supabase SQL Editor.
        </div>
      ) : isAdminInDb === false ? (
        <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <strong>Leads are hidden from you.</strong> The database does not list <code>{loginEmail}</code> as an admin, so it returns no
          bookings even if customers are submitting them. Run this once in the Supabase SQL Editor, then reload:
          <pre className="mt-2 overflow-x-auto rounded bg-white/70 p-2 text-xs">{`insert into public.admin_users (email) values ('${loginEmail.replace(/'/g, "")}') on conflict do nothing;`}</pre>
        </div>
      ) : null}
      {queryError && (
        <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Could not load bookings: {queryError.message}
        </div>
      )}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">
          Booking Requests <span className="text-base font-normal text-muted">({total})</span>
        </h1>
        <a
          href={`/admin/leads/export?${new URLSearchParams({ ...(q ? { q } : {}), ...(status ? { status } : {}) }).toString()}`}
          className="flex items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium text-foreground hover:bg-surface"
        >
          <Download size={15} /> Export CSV
        </a>
      </div>

      <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter by status">
        {[{ key: "", label: "All", n: allCount }, ...statuses.map((s) => ({ key: s, label: s, n: counts[s] ?? 0 }))].map((c) => {
          const active = (status ?? "") === c.key;
          const params = new URLSearchParams({ ...(q ? { q } : {}), ...(c.key ? { status: c.key } : {}) }).toString();
          return (
            <Link
              key={c.key || "all"}
              href={`/admin/leads/${params ? `?${params}` : ""}`}
              aria-current={active ? "page" : undefined}
              className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                active ? "border-primary bg-primary/10 text-primary-dark" : "border-border bg-white text-muted hover:bg-surface"
              } ${c.key === "new" && c.n > 0 && !active ? "border-amber-300 bg-amber-50 text-amber-800" : ""}`}
            >
              {c.label} <span className="opacity-70">{c.n}</span>
            </Link>
          );
        })}
      </div>

      <form className="mb-4 flex flex-wrap gap-3">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search name, phone, email, service, vehicle..."
          className="w-full max-w-sm rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-primary"
        />
        <select
          name="status"
          defaultValue={status ?? ""}
          className="rounded-md border border-border px-3 py-2 text-sm text-foreground"
        >
          <option value="">All statuses</option>
          {statuses.map((s) => (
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
          <p className="px-5 py-8 text-center text-sm text-muted">No booking requests match.</p>
        ) : (
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-left text-xs uppercase text-muted">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Phone</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Vehicle</th>
                <th className="px-5 py-3 font-medium">Travel Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Received</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <BookingRow
                  key={b.id}
                  booking={b}
                  waitingDays={b.status === "new" ? Math.floor((nowMs - new Date(b.created_at).getTime()) / 86_400_000) : 0}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Pagination page={page} total={total} basePath="/admin/leads/" params={{ q, status }} />
    </div>
  );
}
