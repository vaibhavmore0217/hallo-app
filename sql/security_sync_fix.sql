begin;

-- 1) messages: client may change only body / edit_history (live location, edit history). Everything else via RPCs (security definer).
revoke update on public.messages from authenticated, anon;
grant update (body, edit_history) on public.messages to authenticated;

-- 2) calls: client may change only call state
revoke update on public.calls from authenticated, anon;
grant update (status, answered_at, ended_at) on public.calls to authenticated;

-- 3) status_audience: only the owner can read their own list (statuses RLS already filters what others see)
drop policy if exists "signed in users read audience" on public.status_audience;

-- 4) profiles: last_seen no longer readable directly; use peer_last_seen() which respects privacy + block
do $d$ declare cols text; begin
  select string_agg(quote_ident(column_name), ',') into cols from information_schema.columns
   where table_schema='public' and table_name='profiles' and column_name <> 'last_seen';
  execute 'revoke select on public.profiles from anon, authenticated';
  execute 'grant select (' || cols || ') on public.profiles to authenticated';
end $d$;

create or replace function public.peer_last_seen(p_uid uuid) returns timestamptz
language sql stable security definer set search_path=public as $f$
  select p.last_seen from public.profiles p
  where p.id = p_uid and p.show_last_seen is not false
    and coalesce((select m.show_last_seen from public.profiles m where m.id = auth.uid()), true) -- WhatsApp: hide yours = can't see others
    and not exists (select 1 from public.user_blocks b where (b.blocker_id = p_uid and b.blocked_id = auth.uid()) or (b.blocker_id = auth.uid() and b.blocked_id = p_uid))
$f$;
revoke all on function public.peer_last_seen(uuid) from public, anon;
grant execute on function public.peer_last_seen(uuid) to authenticated;

-- 5) per-account synced settings (mute, starred, delete-for-me) across devices
create table if not exists public.user_sync (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  k text not null check (k in ('mute','star','hidden')),
  v jsonb not null default '[]'::jsonb check (jsonb_typeof(v) = 'array' and jsonb_array_length(v) <= 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, k)
);
alter table public.user_sync enable row level security;
drop policy if exists "own sync" on public.user_sync;
create policy "own sync" on public.user_sync for all using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.user_sync to authenticated;

commit;
