import Link from 'next/link'
import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import type { ProductWithCategory } from '@/lib/types'
import { cn } from '@/lib/utils'
import { buildProductWhatsAppUrl, formatProductPrice } from '@/lib/whatsapp-product'
import { getProductPath } from '@/lib/slug'

interface ProductCardProps {
  product: ProductWithCategory
  className?: string
  imagePriority?: boolean
  showFeaturedBadge?: boolean
  showCode?: boolean
  whatsappNumber?: string
  productUrl?: string
}

export function ProductCard({
  product,
  className,
  imagePriority = false,
  showCode = true,
  whatsappNumber,
  productUrl,
}: ProductCardProps) {
  const hasImages = product.images && product.images.length > 0
  const primaryImage = hasImages ? product.images[0] : null
  const formattedPrice = formatProductPrice(product.price)

  const whatsappUrl =
    whatsappNumber && !product.is_sold
      ? buildProductWhatsAppUrl(whatsappNumber, product, productUrl)
      : null

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-sm',
        className
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted sm:aspect-square">
        <Link
          href={getProductPath(product.slug)}
          className="absolute inset-0 z-0 block"
          aria-label={`Ver ${product.name}`}
        >
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              priority={imagePriority}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-muted">
              <span className="font-[family-name:var(--font-playfair)] text-2xl text-muted-foreground/20">
                CU
              </span>
            </div>
          )}
        </Link>

        {product.is_sold && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground backdrop-blur-sm">
            Vendido
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col border-t border-border/60 px-3 py-2.5 sm:px-3.5 sm:py-3">
        <Link
          href={getProductPath(product.slug)}
          className="block flex-1 space-y-0.5 transition-colors duration-300 group-hover:text-foreground/80"
        >
          <h3 className="line-clamp-2 text-[13px] font-normal leading-snug text-foreground sm:text-sm">
            {product.name}
          </h3>
          {showCode && (
            <p className="truncate text-[10px] text-muted-foreground/70 sm:text-[11px]">
              {product.code}
            </p>
          )}
          <p className="text-sm font-medium tabular-nums text-foreground/90 sm:text-[15px]">
            {formattedPrice}
          </p>
        </Link>

        {product.is_sold ? (
          <p className="mt-2.5 rounded-lg bg-muted py-2 text-center text-[11px] font-medium text-muted-foreground sm:text-xs">
            No disponible
          </p>
        ) : whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-[#25D366]/25 bg-[#25D366]/[0.07] text-[11px] font-medium text-[#128C7E] transition-all duration-200 hover:border-[#25D366]/40 hover:bg-[#25D366]/15 active:scale-[0.98] sm:h-9 sm:text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            Consultar
          </a>
        ) : null}
      </div>
    </article>
  )
}
