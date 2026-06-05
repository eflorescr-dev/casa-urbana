import 'server-only'

import { createClient } from '@/lib/supabase/server'
import type { ProductWithCategory } from '@/lib/types'
import { FEATURED_PRODUCTS_HOME_LIMIT } from '@/lib/featured-products.constants'

export async function getFeaturedProductsForHome(): Promise<ProductWithCategory[]> {
  const supabase = await createClient()

  const { data } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('is_featured', true)
    .eq('is_visible', true)
    .order('display_order', { ascending: true, nullsFirst: false })
    .order('created_at', { ascending: false })
    .limit(FEATURED_PRODUCTS_HOME_LIMIT)

  return (data || []) as ProductWithCategory[]
}
