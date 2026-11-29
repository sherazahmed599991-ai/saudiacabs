-- Saudia Cabs — repair everything the public booking form's INSERT needs.
-- Self-contained and safe to re-run: does not depend on 003/005/006.

-- 1. Columns the form writes (email from 004, updated_at from 006)
alter table public.booking_requests add column if not exists email text;
alter table public.booking_requests add column if not exists updated_at timestamptz not null default now();

-- 2. Row level security on, with a bounded anon-insert policy
alter table public.booking_requests enable row level security;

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

-- 3. The anon role needs the table privilege as well as the policy
grant usage on schema public to anon;
grant insert on public.booking_requests to anon;

-- 4. The email format check from 006 can reject odd-but-accepted input and
--    block the whole insert; the app already validates email, so drop it.
alter table public.booking_requests drop constraint if exists booking_requests_email_chk;

-- 5. The rate limiter is optional (the app falls back if it is missing), but
--    if the table exists, anon must be allowed to call the function.
do $$ begin
  if to_regprocedure('public.hit_rate_limit(text,integer,integer)') is not null then
    grant execute on function public.hit_rate_limit(text, integer, integer) to anon, authenticated;
  end if;
end $$;
