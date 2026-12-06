create table if not exists public.chat_seen (user_id uuid not null references public.profiles(id) on delete cascade, conversation_id uuid not null, seen_at timestamptz not null, primary key (user_id, conversation_id));
alter table public.chat_seen enable row level security;
drop policy if exists "own seen" on public.chat_seen;
create policy "own seen" on public.chat_seen for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
