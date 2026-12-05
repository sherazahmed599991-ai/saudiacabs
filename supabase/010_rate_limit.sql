-- Saudia Cabs — durable rate limiter (safe to re-run).
-- Fixes the log line: "Durable rate limit unavailable: Could not find the function
-- public.hit_rate_limit(p_key, p_max, p_window_seconds) in the schema cache".
-- Paste the whole file into Supabase → SQL Editor → Run.
-- It limits how often one visitor can submit the booking form (spam protection).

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

-- Make the API notice the new function right away.
notify pgrst, 'reload schema';
