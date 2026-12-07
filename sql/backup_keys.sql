-- Per-user key for the encrypted local DB backup (Hallo/Databases/msgstore.db.crypt)
create table if not exists public.backup_keys (
  user_id uuid primary key references auth.users(id) on delete cascade,
  k text not null check (length(k) = 44),
  created_at timestamptz not null default now()
);
alter table public.backup_keys enable row level security;
drop policy if exists "own key read" on public.backup_keys;
drop policy if exists "own key insert" on public.backup_keys;
create policy "own key read" on public.backup_keys for select to authenticated using (user_id = auth.uid());
create policy "own key insert" on public.backup_keys for insert to authenticated with check (user_id = auth.uid());
revoke update, delete on public.backup_keys from authenticated, anon;
