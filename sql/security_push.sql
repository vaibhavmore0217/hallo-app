-- applied 2026-12-08. Push for login approval requests and security alerts.
-- Edge Function call-push has a notifySecurity() branch (table device_approvals / security_alerts): reads the row from the DB,
-- sends a plain FCM notification (shows even when the app is closed). Rollback: drop both triggers below.
create or replace function public.hz_sec_push() returns trigger language plpgsql security definer set search_path=public, extensions as $f$
begin
  begin
    perform net.http_post(
      url := 'https://dsnrhfbsrzjbdjtwrrlg.supabase.co/functions/v1/call-push',
      headers := jsonb_build_object('Content-Type','application/json','Authorization','Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'notify_key' limit 1)),
      body := jsonb_build_object('type', tg_op, 'table', tg_table_name, 'record', jsonb_build_object('id', new.id)),
      timeout_milliseconds := 5000);
  exception when others then null; -- a push failure must never block the insert
  end;
  return new;
end $f$;
revoke all on function public.hz_sec_push() from public, anon, authenticated;
drop trigger if exists sec_push on public.device_approvals;
create trigger sec_push after insert on public.device_approvals for each row execute function public.hz_sec_push();
drop trigger if exists sec_push on public.security_alerts;
create trigger sec_push after insert on public.security_alerts for each row execute function public.hz_sec_push();
