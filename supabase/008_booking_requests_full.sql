-- Saudia Cabs — complete booking_requests setup (safe to re-run).
-- Paste the whole file into Supabase → SQL Editor → Run.
-- Self-contained: does not need the earlier migration files.

-- 1. Admin list + helper (used by the row-level-security policies below) ------
create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users
    where lower(email) = lower(auth.jwt() ->> 'email')
  );
$$;
grant execute on function public.is_admin() to authenticated;

-- ADD YOURSELF AS AN ADMIN (replace with your login email, then uncomment):
-- insert into public.admin_users (email) values ('you@yourdomain.com') on conflict do nothing;

-- 2. The table -----------------------------------------------------------------
create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  passengers text,
  service_type text not null,
  travel_date date,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- If the table already existed with fewer columns, add whatever is missing.
alter table public.booking_requests add column if not exists full_name text;
alter table public.booking_requests add column if not exists phone text;
alter table public.booking_requests add column if not exists email text;
alter table public.booking_requests add column if not exists passengers text;
alter table public.booking_requests add column if not exists service_type text;
alter table public.booking_requests add column if not exists travel_date date;
alter table public.booking_requests add column if not exists message text;
alter table public.booking_requests add column if not exists status text not null default 'new';
alter table public.booking_requests add column if not exists created_at timestamptz not null default now();
alter table public.booking_requests add column if not exists updated_at timestamptz not null default now();

-- 3. Data checks ----------------------------------------------------------------
do $$ begin
  alter table public.booking_requests add constraint booking_requests_status_chk
    check (status in ('new','contacted','quoted','booked','completed','cancelled')) not valid;
exception when duplicate_object then null; end $$;

-- 4. Keep updated_at honest -----------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_booking_requests_touch on public.booking_requests;
create trigger trg_booking_requests_touch before update on public.booking_requests
  for each row execute function public.touch_updated_at();

-- 5. Indexes ----------------------------------------------------------------------
create index if not exists booking_requests_created_at_idx on public.booking_requests (created_at desc);
create index if not exists booking_requests_status_idx on public.booking_requests (status);

-- 6. Permissions ------------------------------------------------------------------
alter table public.booking_requests enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on public.booking_requests to anon;
grant select, insert, update, delete on public.booking_requests to authenticated;

-- Website visitors (anon) may ONLY add a plain "new" request with sane field sizes.
drop policy if exists "Allow public insert" on public.booking_requests;
create policy "Allow public insert" on public.booking_requests
  for insert to anon
  with check (
    status = 'new'
    and char_length(full_name) between 1 and 100
    and char_length(phone) between 1 and 25
    and char_length(service_type) between 1 and 100
    and (passengers is null or char_length(passengers) <= 60)
    and (message is null or char_length(message) <= 2000)
    and (email is null or char_length(email) <= 254)
  );

-- Admins (listed in admin_users) can read, edit and delete leads.
drop policy if exists "Admins view booking requests" on public.booking_requests;
create policy "Admins view booking requests" on public.booking_requests
  for select to authenticated using (public.is_admin());

drop policy if exists "Admins update booking requests" on public.booking_requests;
create policy "Admins update booking requests" on public.booking_requests
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins delete booking requests" on public.booking_requests;
create policy "Admins delete booking requests" on public.booking_requests
  for delete to authenticated using (public.is_admin());

-- 7. Make the API notice the new columns right away -------------------------------
notify pgrst, 'reload schema';
