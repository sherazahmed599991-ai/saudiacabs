export function formatSAR(amount: number) {
  return `SAR ${Number(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Riyadh" });
}

/** The Saudi calendar date (YYYY-MM-DD) of a timestamp. */
export function riyadhDate(iso: string | number | Date): string {
  return new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Riyadh" });
}

/**
 * Digits for a wa.me link. wa.me needs the country code, but customers often
 * type Saudi mobiles locally (05XXXXXXXX), which would open a broken chat.
 */
export function waNumber(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "").replace(/^00/, "");
  if (/^05\d{8}$/.test(digits)) return `966${digits.slice(1)}`;
  if (/^5\d{8}$/.test(digits)) return `966${digits}`;
  return digits.replace(/^9660(?=5)/, "966");
}

/** The "passengers" column now stores the vehicle type; older leads hold a count. */
export function vehicleLabel(value: string | null): "Passengers" | "Vehicle" {
  return value && /^\d+(\s*[-–+]\s*\d*)?$/.test(value.trim()) ? "Passengers" : "Vehicle";
}

/** "bank_transfer" -> "bank transfer" */
export function humanize(value: string): string {
  return value.replace(/_/g, " ");
}

/** Today's date (YYYY-MM-DD) in Saudi time, so "overdue" doesn't flip at UTC midnight. */
export function todayInRiyadh(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Riyadh" });
}

/** An invoice is overdue when it was sent, has a due date, and that date has passed. */
export function isOverdue(inv: { status: string; due_date: string | null }): boolean {
  return inv.status === "sent" && !!inv.due_date && inv.due_date < todayInRiyadh();
}
