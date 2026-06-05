import { createClient } from '@/lib/supabase/server'
import { ProductCard } from '@/components/product/product-card'
import type { ProductWithCategory } from '@/lib/types'
import { PackageSearch } from 'lucide-react'
import { getSiteSettings } from '@/lib/get-site-settings'

interface CatalogGridProps {
  categorySlug?: string
  searchQuery?: string
  orderBy?: string
}

export async function CatalogGrid({ categorySlug, searchQuery, orderBy }: CatalogGridProps) {
  const supabase = await createClient()

  let query = supabase
    .from('products')
    .select('*, categories(*)')
    .eq('is_visible', true)

  // Apply category filter
  if (categorySlug) {
    const { data: category } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', categorySlug)
      .single()

    if (category) {
      query = query.eq('category_id', category.id)
    }
  }

  // Apply search filter
  if (searchQuery) {
    query = query.or(`name.ilike.%${searchQuery}%,code.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
  }

  // Apply ordering
  switch (orderBy) {
    case 'price_asc':
      query = query.order('price', { ascending: true })
      break
    case 'price_desc':
      query = query.order('price', { ascending: false })
      break
    case 'name_asc':
      query = query.order('name', { ascending: true })
      break
    default:
      query = query
        .order('display_order', { ascending: true, nullsFirst: false })
        .order('created_at', { ascending: false })
  }

  const { data: products } = await query

  const allProducts = (products || []) as ProductWithCategory[]
  const settings = await getSiteSettings()
  const whatsappNumber = settings.phone ? `${settings.country_code}${settings.phone}` : undefined

  if (allProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <PackageSearch className="h-16 w-16 text-muted-foreground/50" />
        <h3 className="mt-4 text-lg font-medium text-foreground">
          No se encontraron productos
        </h3>
        <p className="mt-2 text-muted-foreground">
          {searchQuery 
            ? 'Intenta con otra búsqueda o limpia los filtros.'
            : 'No hay productos disponibles en esta categoría.'}
        </p>
      </div>
    )
  }

  return (
    <div>
      <p className="mb-6 text-sm text-muted-foreground">
        {allProducts.length} {allProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
      </p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-3">
        {allProducts.map((product) => (
          <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
        ))}
      </div>
    </div>
  )
}
