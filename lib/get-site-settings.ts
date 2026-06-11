import { createClient } from '@/lib/supabase/server'
import type { SiteSettings } from '@/lib/types'

const defaults: SiteSettings = {
  id: 'main',
  hero_image_url: null,
  hero_title_line1: 'Tu espacio,',
  hero_title_accent: 'tu estilo',
  hero_description:
    'Descubre piezas únicas para transformar tu espacio con estilo y personalidad.',
  country_code: '506',
  phone: '60110424',
  email: '',
  address: '',
  city: '',
  country: 'Costa Rica',
  instagram_url: '',
  tiktok_url: 'https://www.tiktok.com/@tiendacasaurbana',
  facebook_url: '',
  whatsapp_message: 'Hola, vi su catálogo en Casa Urbana y me gustaría recibir más información.',
  updated_at: '',
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'main')
    .maybeSingle()

  return { ...defaults, ...data }
}
