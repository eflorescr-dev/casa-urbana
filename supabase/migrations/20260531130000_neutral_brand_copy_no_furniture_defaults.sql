-- Actualiza textos por defecto que mencionaban "muebles" (Casa Urbana no es una mueblería)

update public.site_settings
set
  hero_description = 'Descubre piezas únicas para transformar tu espacio con estilo y personalidad.'
where id = 'main'
  and (
    hero_description is null
    or hero_description ilike '%mueble%'
    or hero_description ilike '%hogar en un espacio único%'
  );

update public.site_settings
set
  whatsapp_message = 'Hola, vi su catálogo en Casa Urbana y me gustaría recibir más información.'
where id = 'main'
  and (
    whatsapp_message is null
    or whatsapp_message ilike '%mueble%'
  );
