-- Status privacy. Run in Supabase SQL editor after review.
create table if not exists public.status_audience (
  owner_id uuid primary key references public.profiles(id) on delete cascade,
  mode text not null default 'except' check (mode in ('except','only')),
  viewer_ids uuid[] not null default '{}'
);
alter table public.status_audience enable row level security;
create policy "owner manages own audience" on public.status_audience for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "anyone signed in reads audience" on public.status_audience for select to authenticated using (true);

-- Statuses: viewers must pass the owner's audience. Permissive policies OR together,
-- so REMOVE any existing broad select policy on statuses before adding this one.
create policy "status visible by audience" on public.statuses for select to authenticated using (
  user_id = auth.uid() or not exists (
    select 1 from public.status_audience a
    where a.owner_id = statuses.user_id and (
      (a.mode = 'except' and auth.uid() = any(a.viewer_ids)) or
      (a.mode = 'only' and not (auth.uid() = any(a.viewer_ids)))
    )
  )
);
