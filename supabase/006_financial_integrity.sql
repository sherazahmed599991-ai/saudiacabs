-- Saudia Cabs — financial integrity + durable rate limiting
-- Run in the Supabase SQL Editor AFTER 002–005. Safe to re-run.

-- ───────────────────────────────────────────────
-- 1. Receipts must never vanish because an invoice was deleted
-- ───────────────────────────────────────────────
-- Was "on delete cascade": deleting a paid invoice silently erased its receipt.
-- Now deleting an invoice that has a receipt fails; delete the receipt first.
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

-- ───────────────────────────────────────────────
-- 2. Atomic "mark invoice paid"
-- ───────────────────────────────────────────────
-- SECURITY INVOKER (default): RLS still applies, so only is_admin() callers
-- can run it. The row lock + single transaction means a double-click or a
-- failed second step can no longer leave a receipt on an unpaid invoice.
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

-- ───────────────────────────────────────────────
-- 3. Durable rate limiter (shared across serverless instances)
-- ───────────────────────────────────────────────
create table if not exists public.rate_limits (
  key text primary key,
  count integer not null,
  reset_at timestamptz not null
);

alter table public.rate_limits enable row level security;
-- No policies on purpose: only the SECURITY DEFINER function below touches it.

create or replace function public.hit_rate_limit(p_key text, p_max integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  if p_key is null or length(p_key) > 200 or p_max < 1 or p_window_seconds < 1 then
    return false;
  end if;

  -- Opportunistic cleanup keeps the table small.
  if random() < 0.02 then
    delete from public.rate_limits where reset_at < now();
  end if;

  insert into public.rate_limits as r (key, count, reset_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update
    set count = case when r.reset_at < now() then 1 else r.count + 1 end,
        reset_at = case when r.reset_at < now() then now() + make_interval(secs => p_window_seconds) else r.reset_at end
  returning count into v_count;

  return v_count <= p_max;
end;
$$;

revoke all on function public.hit_rate_limit(text, integer, integer) from public;
grant execute on function public.hit_rate_limit(text, integer, integer) to anon, authenticated;

-- ───────────────────────────────────────────────
-- 3b. Admins must be able to delete leads
-- ───────────────────────────────────────────────
-- Without a DELETE policy, row-level security makes the delete button do
-- nothing (no error, zero rows). Also in 005; repeated so it is never missed.
drop policy if exists "Admins delete booking requests" on public.booking_requests;
create policy "Admins delete booking requests" on public.booking_requests
  for delete to authenticated using (public.is_admin());

-- ───────────────────────────────────────────────
-- 4. Small hygiene items
-- ───────────────────────────────────────────────
-- Defined here too (also in 005) so this file runs even if 005 hasn't been applied.
create or replace function public.touch_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

alter table public.booking_requests add column if not exists email text;
alter table public.booking_requests add column if not exists updated_at timestamptz not null default now();
drop trigger if exists trg_booking_requests_touch on public.booking_requests;
create trigger trg_booking_requests_touch before update on public.booking_requests
  for each row execute function public.touch_updated_at();

do $$ begin
  alter table public.booking_requests add constraint booking_requests_email_chk
    check (email is null or email ~ '^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$') not valid;
exception when duplicate_object then null; end $$;
