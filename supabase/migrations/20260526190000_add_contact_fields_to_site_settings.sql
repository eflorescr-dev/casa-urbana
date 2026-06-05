alter table public.site_settings
  add column if not exists country_code text default '506',
  add column if not exists phone text default '60110424',
  add column if not exists email text default '',
  add column if not exists address text default '',
  add column if not exists city text default '',
  add column if not exists country text default '',
  add column if not exists instagram_url text default '',
  add column if not exists facebook_url text default '',
  add column if not exists whatsapp_message text default 'Hola, me gustaría obtener más información sobre los muebles disponibles.';

update public.site_settings
set
  country_code = '506',
  phone = '60110424',
  email = 'info@casaurbana.cr',
  address = 'Pérez Zeledón',
  city = 'San José',
  country = 'Costa Rica',
  instagram_url = 'https://instagram.com/casaurbana',
  facebook_url = 'https://facebook.com/casaurbana',
  whatsapp_message = 'Hola, me gustaría obtener más información sobre los muebles disponibles.'
where id = 'main';
