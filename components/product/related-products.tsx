import { createClient } from '@/lib/supabase/server'
import { ProductCard } from '@/components/product/product-card'
import type { ProductWithCategory } from '@/lib/types'
import { getSiteSettings } from '@/lib/get-site-settings'

interface RelatedProductsProps {
  categoryId: string | null
  currentProductId: string
}

export async function RelatedProducts({ categoryId, currentProductId }: RelatedProductsProps) {
  if (!categoryId) return null

  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('category_id', categoryId)
    .eq('is_visible', true)
    .neq('id', currentProductId)
    .order('created_at', { ascending: false })
    .limit(4)

  const relatedProducts = (products || []) as ProductWithCategory[]

  if (relatedProducts.length === 0) return null

  const settings = await getSiteSettings()
  const whatsappNumber = settings.phone ? `${settings.country_code}${settings.phone}` : undefined

  return (
    <section className="mt-10 border-t border-border pt-10 sm:mt-16 sm:pt-16">
      <h2 className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
        Productos Relacionados
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-4">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} whatsappNumber={whatsappNumber} />
        ))}
      </div>
    </section>
  )
}
