-- Run once in Supabase SQL editor. Lets Realtime push these tables to the app (RLS still decides who gets which row).
do $$ begin
  begin alter publication supabase_realtime add table public.device_approvals; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.statuses; exception when duplicate_object then null; end;
end $$;
