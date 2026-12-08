"use client";

import { Fragment, useActionState, useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Pencil, Trash2, X, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { updateBookingStatus, updateBooking, deleteBooking, confirmBooking } from "./actions";
import type { BookingEditState } from "./actions";
import SubmitButton from "@/components/admin/SubmitButton";
import type { BookingRequest } from "@/lib/types";
import { waNumber } from "@/lib/format";

const statuses = ["new", "contacted", "quoted", "booked", "completed", "cancelled"];
const initialEditState: BookingEditState = { status: "idle", message: "" };
const inputClass = "w-full rounded-md border border-border px-2.5 py-1.5 text-sm outline-none focus:border-primary";

function StatusSelect({ id, status }: { id: string; status: string }) {
  const updateWithId = updateBookingStatus.bind(null, id);
  return (
    <form action={updateWithId}>
      <select
        key={status}
        aria-label="Booking status"
        name="status"
        defaultValue={status}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="rounded-md border border-border px-2 py-1 text-xs font-medium text-foreground"
      >
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </form>
  );
}

export default function BookingRow({ booking, waitingDays = 0 }: { booking: BookingRequest; waitingDays?: number }) {
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const updateWithId = updateBooking.bind(null, booking.id);
  const [state, formAction] = useActionState(updateWithId, initialEditState);

  const [lastStatus, setLastStatus] = useState(state.status);
  if (state.status !== lastStatus) {
    setLastStatus(state.status);
    if (state.status === "success") setEditing(false);
  }

  const waText = encodeURIComponent(`Assalamu Alaikum ${booking.full_name}, this is Saudia Cabs regarding your ${booking.service_type} request.`);
  const waHref = `https://wa.me/${waNumber(booking.phone)}?text=${waText}`;
  const telHref = `tel:${booking.phone}`;

  async function handleDelete() {
    if (!confirm(`Delete booking request from ${booking.full_name}? This cannot be undone.`)) return;
    await deleteBooking(booking.id);
  }

  async function handleConfirm() {
    const note = booking.email ? `An email will be sent to ${booking.email}.` : "No email on file, so nothing will be emailed.";
    if (!confirm(`Confirm booking for ${booking.full_name}? ${note}`)) return;
    await confirmBooking(booking.id);
  }

  const canConfirm = ["new", "contacted", "quoted"].includes(booking.status);

  const received = new Date(booking.created_at);
  const when = received.toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Riyadh" });
  const hasMore = Boolean(booking.message) || Boolean(booking.email);

  if (!editing) {
    return (
      <Fragment>
      <tr className={`border-b border-border last:border-0 ${booking.status === "new" ? "bg-amber-50/40" : ""}`}>
        <td className="px-5 py-3">
          <div className="flex items-center gap-2">
            {booking.status === "new" && <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" title="New" aria-label="New" />}
            <span className="font-medium text-foreground">{booking.full_name}</span>
          </div>
          {booking.email && <div className="text-xs text-muted">{booking.email}</div>}
          {hasMore && (
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-1 flex items-center gap-1 text-xs text-primary-dark">
              {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />} {open ? "Hide details" : booking.message ? "Show message" : "Details"}
            </button>
          )}
        </td>
        <td className="px-5 py-3 text-muted">{booking.phone}</td>
        <td className="px-5 py-3 text-muted">{booking.service_type}</td>
        <td className="px-5 py-3 text-muted">{booking.passengers ?? "—"}</td>
        <td className="px-5 py-3 text-muted">{booking.travel_date ?? "—"}</td>
        <td className="px-5 py-3">
          <StatusSelect id={booking.id} status={booking.status} />
        </td>
        <td className="px-5 py-3 text-muted">
          <div>{when}</div>
          {waitingDays > 0 && <div className="text-xs font-medium text-amber-700">waiting {waitingDays}d+</div>}
        </td>
        <td className="px-5 py-3">
          <div className="flex items-center justify-end gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label={`WhatsApp ${booking.full_name}`} className="text-muted hover:text-primary">
              <MessageCircle size={15} />
            </a>
            <a href={telHref} title="Call" aria-label={`Call ${booking.full_name}`} className="text-muted hover:text-primary">
              <Phone size={15} />
            </a>
            {canConfirm && (
              <button onClick={handleConfirm} title="Confirm booking" aria-label={`Confirm ${booking.full_name}`} className="flex items-center gap-1 text-xs font-medium text-green-700">
                <CheckCircle2 size={15} /> Confirm
              </button>
            )}
            <Link href={`/admin/quotations/new?bookingId=${booking.id}`} className="text-xs font-medium text-primary">
              Quote
            </Link>
            <button onClick={() => setEditing(true)} title="Edit" aria-label={`Edit ${booking.full_name}`} className="text-muted hover:text-foreground">
              <Pencil size={15} />
            </button>
            <button onClick={handleDelete} title="Delete" aria-label={`Delete ${booking.full_name}`} className="text-muted hover:text-red-600">
              <Trash2 size={15} />
            </button>
          </div>
        </td>
      </tr>
      {open && (
        <tr className="border-b border-border bg-surface/60">
          <td colSpan={8} className="px-5 py-3 text-sm text-foreground">
            {booking.email && <div className="mb-1 text-xs text-muted">Email: {booking.email}</div>}
            {booking.message ? <p className="whitespace-pre-wrap break-words">{booking.message}</p> : <p className="text-muted">No message.</p>}
          </td>
        </tr>
      )}
      </Fragment>
    );
  }

  return (
    <tr className="border-b border-border last:border-0 bg-surface">
      <td colSpan={8} className="px-5 py-4">
        <form action={formAction} className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <input name="fullName" defaultValue={booking.full_name} placeholder="Full name" className={inputClass} required />
          <input name="phone" defaultValue={booking.phone} placeholder="Phone" className={inputClass} required />
          <input name="email" type="email" defaultValue={booking.email ?? ""} placeholder="Email" className={inputClass} />
          <input name="passengers" defaultValue={booking.passengers ?? ""} placeholder="Vehicle type" className={inputClass} />
          <input name="serviceType" defaultValue={booking.service_type} placeholder="Service type" className={inputClass} required />
          <input name="travelDate" type="date" defaultValue={booking.travel_date ?? ""} className={inputClass} />
          <textarea name="message" rows={4} defaultValue={booking.message ?? ""} placeholder="Message" className={`col-span-2 md:col-span-3 ${inputClass}`} />

          {state.status === "error" && (
            <p className="col-span-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600 md:col-span-3">{state.message}</p>
          )}

          <div className="col-span-2 flex items-center gap-2 md:col-span-3">
            <SubmitButton pendingText="Saving..." className="rounded-md bg-primary px-4 py-1.5 text-sm font-semibold text-white disabled:opacity-60">
              Save
            </SubmitButton>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm text-muted"
            >
              <X size={14} /> Cancel
            </button>
          </div>
        </form>
      </td>
    </tr>
  );
}
