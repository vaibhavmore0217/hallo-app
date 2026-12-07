-- Status privacy: allow download / allow reshare (owner setting, copied onto each status when posted)
alter table public.status_audience add column if not exists allow_download boolean not null default false;
alter table public.status_audience add column if not exists allow_reshare boolean not null default false;
alter table public.statuses add column if not exists allow_download boolean not null default false;
alter table public.statuses add column if not exists allow_reshare boolean not null default false;
