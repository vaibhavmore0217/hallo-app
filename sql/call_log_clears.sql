-- Per-user "Clear call log" marker. Run once in Supabase SQL editor.
create table if not exists public.call_log_clears (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  cleared_at timestamptz not null default now()
);
alter table public.call_log_clears enable row level security;
create policy "owner reads own clear" on public.call_log_clears for select to authenticated using (user_id = auth.uid());
create policy "owner writes own clear" on public.call_log_clears for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
