-- Saudia Cabs — "Mark as Paid" support (safe to re-run).
-- Fixes: "Could not mark the invoice as paid."
-- Paste the whole file into Supabase → SQL Editor → Run.
-- Needs: the invoices and receipts tables (supabase/002_admin_panel.sql) and
-- is_admin() with your email in admin_users (supabase/008_booking_requests_full.sql).

-- One receipt per invoice, and receipts are never silently deleted with an invoice.
create unique index if not exists receipts_invoice_id_key on public.receipts (invoice_id);

do $$
declare c text;
begin
  select conname into c
  from pg_constraint
  where conrelid = 'public.receipts'::regclass
    and contype = 'f'
    and confrelid = 'public.invoices'::regclass;
  if c is not null then
    execute format('alter table public.receipts drop constraint %I', c);
  end if;
  alter table public.receipts
    add constraint receipts_invoice_id_fkey
    foreign key (invoice_id) references public.invoices(id) on delete restrict;
end $$;

-- Creates the receipt and marks the invoice paid in one step.
-- SECURITY INVOKER (default): row-level security still applies, so only
-- people listed in admin_users can use it.
create or replace function public.mark_invoice_paid(p_invoice_id uuid, p_method text)
returns uuid
language plpgsql
as $$
declare
  v_invoice public.invoices%rowtype;
  v_receipt_id uuid;
begin
  if p_method not in ('cash','card','bank_transfer','other') then
    raise exception 'invalid payment method';
  end if;

  select * into v_invoice from public.invoices where id = p_invoice_id for update;
  if not found then
    raise exception 'invoice not found';
  end if;
  if v_invoice.status in ('paid','cancelled') then
    raise exception 'invoice is already %', v_invoice.status;
  end if;
  if v_invoice.total <= 0 then
    raise exception 'invoice total must be greater than zero';
  end if;

  insert into public.receipts (invoice_id, amount_paid, payment_method)
  values (p_invoice_id, v_invoice.total, p_method)
  returning id into v_receipt_id;

  update public.invoices set status = 'paid' where id = p_invoice_id;

  return v_receipt_id;
end;
$$;

revoke all on function public.mark_invoice_paid(uuid, text) from public, anon;
grant execute on function public.mark_invoice_paid(uuid, text) to authenticated;

-- Make the API notice the new function right away.
notify pgrst, 'reload schema';
