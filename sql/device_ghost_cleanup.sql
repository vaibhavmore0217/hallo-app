-- touch_device: also remove this user's "ghost" sessions (created by the login function but never registered
-- with touch_device, so no session_devices row). They showed up as "Secondary devices" with label/device_id null.
-- Only the caller's own ghosts older than 15 min are removed; a login still finishing registration is safe.
CREATE OR REPLACE FUNCTION public.touch_device(p_device text, p_label text, p_platform text, p_ua text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  v_uid uuid := auth.uid();
  v_sid uuid := nullif(auth.jwt() ->> 'session_id', '')::uuid;
  v_ip text := trim(split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ''), ',', 1));
  v_others int;
  v_has_primary boolean;
begin
  if v_uid is null or v_sid is null then return jsonb_build_object('blocked', false); end if; if not exists (select 1 from auth.sessions where id = v_sid) then return jsonb_build_object('blocked', true, 'reason', 'loggedout'); end if;
  if p_device is not null and exists (select 1 from device_blocks where user_id = v_uid and device_id = p_device and until > now()) then
    delete from auth.refresh_tokens where session_id = v_sid;
    delete from auth.sessions where id = v_sid;
    return jsonb_build_object('blocked', true, 'reason', 'logout');
  end if;
  -- ghost sessions of this user: never registered, older than 15 min
  delete from auth.sessions
   where user_id = v_uid and id <> v_sid and created_at < now() - interval '15 minutes'
     and id not in (select session_id from session_devices where user_id = v_uid);
  if p_device is not null then
    select count(distinct d.device_id) into v_others
      from session_devices d join auth.sessions s on s.id = d.session_id
     where d.user_id = v_uid and d.device_id is not null
       and d.device_id <> left(p_device, 80) and s.id <> v_sid;
    if v_others >= 3 then
      delete from auth.refresh_tokens where session_id = v_sid;
      delete from auth.sessions where id = v_sid;
      return jsonb_build_object('blocked', true, 'reason', 'limit');
    end if;
  end if;
  select exists (select 1 from session_devices d join auth.sessions s on s.id = d.session_id
                  where d.user_id = v_uid and d.is_primary and s.id <> v_sid
                    and (p_device is null or d.device_id is distinct from left(p_device, 80)))
    into v_has_primary;
  insert into session_devices(session_id, user_id, device_id, label, platform, ua, ip, is_primary)
  values (v_sid, v_uid, left(p_device, 80), left(p_label, 120), left(p_platform, 40), left(p_ua, 400), left(v_ip, 60), not v_has_primary)
  on conflict (session_id) do update set last_seen = now(), label = excluded.label, ip = excluded.ip, device_id = excluded.device_id;
  if p_device is not null then
    delete from auth.sessions where user_id = v_uid and id <> v_sid
      and id in (select session_id from session_devices where user_id = v_uid and device_id = left(p_device, 80) and session_id <> v_sid);
    delete from session_devices where user_id = v_uid and device_id = left(p_device, 80) and session_id <> v_sid;
  end if;
  return jsonb_build_object('blocked', false);
end $function$;
