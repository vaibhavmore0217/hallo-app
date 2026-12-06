-- applied 2026-12-06
create or replace function public.avatars(p_ids uuid[]) returns table(id uuid, avatar_data text)
language sql stable security definer set search_path=public as $f$
  select p.id, case when exists (select 1 from public.user_blocks b where b.blocker_id = p.id and b.blocked_id = auth.uid()) then null else p.avatar_data end
  from public.profiles p where p.id = any(p_ids[1:200]) and auth.uid() is not null
$f$;
revoke all on function public.avatars(uuid[]) from public, anon;
grant execute on function public.avatars(uuid[]) to authenticated;
revoke select (avatar_data) on public.profiles from authenticated, anon;

create or replace function public.hz_call_push() returns trigger language plpgsql security definer set search_path=public, extensions as $f$
begin
  perform net.http_post(
    url := 'https://dsnrhfbsrzjbdjtwrrlg.supabase.co/functions/v1/call-push',
    headers := jsonb_build_object('Content-Type','application/json','Authorization','Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'notify_key' limit 1)),
    body := jsonb_build_object('type', tg_op, 'table', 'calls', 'record', jsonb_build_object('id', new.id)),
    timeout_milliseconds := 5000);
  return new;
end $f$;
revoke all on function public.hz_call_push() from public, anon, authenticated;
drop trigger if exists call_push on public.calls;
create trigger call_push after insert or update of status on public.calls for each row when (new.blocked_drop is not true) execute function public.hz_call_push();
