import Link from 'next/link'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { getFeaturedProductsForHome } from '@/lib/get-featured-products'
import { getSiteSettings } from '@/lib/get-site-settings'

export async function FeaturedProducts() {
  const [featuredProducts, settings] = await Promise.all([
    getFeaturedProductsForHome(),
    getSiteSettings(),
  ])
  const whatsappNumber = settings.phone ? `${settings.country_code}${settings.phone}` : undefined

  if (featuredProducts.length === 0) {
    return (
      <section className="bg-background px-3 pb-10 pt-4 sm:px-4 sm:pb-16 sm:pt-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Destacado
          </h2>
          <Link href="/catalogo" className="mt-6 inline-block">
            <Button variant="outline" size="lg">
              Ver catálogo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-background pb-8 pt-4 sm:pb-12 sm:pt-6 lg:pb-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-8">
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
            Destacado
          </h2>
          <Link href="/catalogo" className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
            Ver todo →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 xl:grid-cols-5">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              imagePriority={index < 6}
              showCode={false}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
