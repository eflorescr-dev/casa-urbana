create table if not exists public.site_settings (
  id text primary key,
  hero_image_url text,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id)
values ('main')
on conflict (id) do nothing;
