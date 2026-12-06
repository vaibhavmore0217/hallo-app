begin;

-- 1) Disappearing messages per chat (WhatsApp: one setting for everyone in the chat)
alter table public.conversations add column if not exists disappear_mins integer check (disappear_mins is null or disappear_mins between 1 and 525600);

create or replace function public.set_disappear(p_cid uuid, p_mins integer) returns void
language plpgsql security definer set search_path=public as $f$
begin
  if auth.uid() is null or not exists (select 1 from public.conversation_participants where conversation_id = p_cid and user_id = auth.uid()) then
    raise exception 'not allowed';
  end if;
  update public.conversations set disappear_mins = nullif(greatest(coalesce(p_mins,0),0),0) where id = p_cid;
end $f$;
revoke all on function public.set_disappear(uuid, integer) from public, anon;
grant execute on function public.set_disappear(uuid, integer) to authenticated;

-- server sets expiry (client value can't extend or skip it)
create or replace function public.hz_msg_expiry() returns trigger language plpgsql security definer set search_path=public as $f$
declare d integer;
begin
  select disappear_mins into d from public.conversations where id = new.conversation_id;
  if d is not null and coalesce(new.kind,'') <> 'system' then new.expires_at := now() + make_interval(mins => d); end if;
  return new;
end $f$;
drop trigger if exists hz_msg_expiry on public.messages;
create trigger hz_msg_expiry before insert on public.messages for each row execute function public.hz_msg_expiry();

-- 2) Duplicate call push: call_push and on_call_push both fire. Keep the one that reads its key from vault.
do $d$ declare v text; begin
  select pg_get_triggerdef(oid) into v from pg_trigger where tgname = 'call_push' and tgrelid = 'public.calls'::regclass;
  if v is not null then
    if v like '%notify-message%' then
      execute 'drop trigger call_push on public.calls';   -- same function as on_call_push, and it had the service key hardcoded
      raise notice 'call_push dropped (duplicate)';
    else
      raise exception 'call_push calls a different function: %', substring(v from 'functions/v1/[a-z0-9_-]+');
    end if;
  end if;
end $d$;

commit;

-- 3) Delete expired messages from the database every 10 minutes
create extension if not exists pg_cron;
select cron.unschedule(jobid) from cron.job where jobname = 'hallo-expire-messages';
create or replace function public.hz_expire_messages() returns void language plpgsql security definer set search_path=public as $f$
begin
  delete from public.message_reactions where message_id in (select id from public.messages where expires_at < now());
  delete from public.message_receipts where message_id in (select id from public.messages where expires_at < now());
  begin
    delete from public.messages where expires_at < now();
  exception when foreign_key_violation then
    update public.messages set body = null where expires_at < now() and body is not null; -- another table still points at it: at least wipe the text
  end;
end $f$;
revoke all on function public.hz_expire_messages() from public, anon, authenticated;
select cron.schedule('hallo-expire-messages', '*/10 * * * *', $$select public.hz_expire_messages()$$);
