export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  created_at: string
}

export interface Product {
  id: string
  code: string
  name: string
  slug: string
  description: string | null
  price: number
  display_order: number | null
  category_id: string | null
  category?: Category
  images: string[]
  dimensions: string | null
  materials: string | null
  colors: string[] | null
  is_featured: boolean
  is_visible: boolean
  is_sold: boolean
  created_at: string
  updated_at: string
}

export interface ProductWithCategory extends Product {
  categories: Category | null
}

export interface SiteSettings {
  id: string
  hero_image_url: string | null
  hero_title_line1: string
  hero_title_accent: string
  hero_description: string
  country_code: string
  phone: string
  email: string
  address: string
  city: string
  country: string
  instagram_url: string
  tiktok_url: string
  facebook_url: string
  whatsapp_message: string
  updated_at: string
}
