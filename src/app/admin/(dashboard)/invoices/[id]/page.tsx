import { notFound } from "next/navigation";
import ErrorBanner from "@/components/admin/ErrorBanner";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Invoice } from "@/lib/types";
import { formatDate } from "@/lib/format";
import InvoiceDetail from "./InvoiceDetail";
import InvoiceActions from "./InvoiceActions";

export const metadata = { title: "Invoice — Admin", robots: { index: false, follow: false } };

export default async function InvoiceDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { id } = await params;
  const { error: actionError, notice } = await searchParams;
  const supabase = await createSupabaseServerClient();
  const { data: invoice } = await supabase.from("invoices").select("*").eq("id", id).single();

  if (!invoice) notFound();

  const inv = invoice as Invoice;

  return (
    <div>
      <ErrorBanner message={actionError} notice={notice} />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">{inv.number}</h1>
        <p className="text-sm text-muted">Created {formatDate(inv.created_at)}</p>
      </div>

      <InvoiceDetail invoice={inv} />

      <InvoiceActions id={inv.id} status={inv.status} />
    </div>
  );
}
