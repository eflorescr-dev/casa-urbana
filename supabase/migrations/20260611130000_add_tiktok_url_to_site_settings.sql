alter table public.site_settings
  add column if not exists tiktok_url text default '';

update public.site_settings
set tiktok_url = 'https://www.tiktok.com/@tiendacasaurbana'
where id = 'main' and (tiktok_url is null or tiktok_url = '');
