import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="rounded-lg border border-border bg-white p-6 text-sm text-muted">
      <h2 className="mb-1 text-lg font-bold text-foreground">Not found</h2>
      <p className="mb-4">This record does not exist or has been deleted.</p>
      <Link href="/admin" className="font-medium text-primary-dark underline">
        Back to the dashboard
      </Link>
    </div>
  );
}
