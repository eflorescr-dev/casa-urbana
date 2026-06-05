alter table public.site_settings
  add column if not exists hero_title_line1 text default 'Tu espacio,',
  add column if not exists hero_title_accent text default 'tu estilo',
  add column if not exists hero_description text default 'Descubre nuestra colección exclusiva de muebles diseñados para transformar tu hogar en un espacio único y elegante.';

update public.site_settings
set
  hero_title_line1 = coalesce(hero_title_line1, 'Tu espacio,'),
  hero_title_accent = coalesce(hero_title_accent, 'tu estilo'),
  hero_description = coalesce(hero_description, 'Descubre nuestra colección exclusiva de muebles diseñados para transformar tu hogar en un espacio único y elegante.')
where id = 'main';
