import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { ProductGallery } from '@/components/product/product-gallery'
import { ProductInfo } from '@/components/product/product-info'
import { ProductActions } from '@/components/product/product-actions'
import { RelatedProducts } from '@/components/product/related-products'
import { ProductBreadcrumb } from '@/components/product/product-breadcrumb'
import type { ProductWithCategory } from '@/lib/types'
import { getSiteSettings } from '@/lib/get-site-settings'
import { getProductPath, parseSlugParam } from '@/lib/slug'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params
  const slug = parseSlugParam(rawSlug)
  const supabase = await createClient()
  
  const { data: product } = await supabase
    .from('products')
    .select('name, description, images')
    .eq('slug', slug)
    .eq('is_visible', true)
    .single()

  if (!product) {
    return {
      title: 'Producto no encontrado',
    }
  }

  return {
    title: product.name,
    description: product.description || `Descubre ${product.name} en Casa Urbana.`,
    openGraph: {
      title: `${product.name} | Casa Urbana`,
      description: product.description || `Descubre ${product.name} en Casa Urbana.`,
      images: product.images?.[0] ? [product.images[0]] : [],
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug: rawSlug } = await params
  const slug = parseSlugParam(rawSlug)
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('slug', slug)
    .eq('is_visible', true)
    .single()

  if (!product) {
    notFound()
  }

  const typedProduct = product as ProductWithCategory
  const settings = await getSiteSettings()
  const whatsappNumber = `${settings.country_code}${settings.phone}`
  const headersList = await headers()
  const host = headersList.get('host') || ''
  const protocol = headersList.get('x-forwarded-proto') || 'https'
  const productUrl = `${protocol}://${host}${getProductPath(typedProduct.slug)}`

  return (
    <div className="min-h-screen">
      <ProductBreadcrumb product={typedProduct} />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 lg:px-8 lg:py-12">
        <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:gap-12">
          <ProductGallery images={typedProduct.images} name={typedProduct.name} />

          <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
            <ProductInfo product={typedProduct} />
            <ProductActions
              product={typedProduct}
              whatsappNumber={whatsappNumber}
              productUrl={productUrl}
            />
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts 
          categoryId={typedProduct.category_id} 
          currentProductId={typedProduct.id}
        />
      </div>
    </div>
  )
}
