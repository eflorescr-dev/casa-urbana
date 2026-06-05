import type { ProductWithCategory } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Ruler, Layers, Palette } from 'lucide-react'

interface ProductInfoProps {
  product: ProductWithCategory
}

export function ProductInfo({ product }: ProductInfoProps) {
  const formattedPrice = new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(product.price)

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">
      {/* Category & Badges */}
      <div className="flex flex-wrap items-center gap-2">
        {product.categories && (
          <Badge variant="secondary" className="uppercase text-xs tracking-wider">
            {product.categories.name}
          </Badge>
        )}
        {product.is_sold && (
          <Badge variant="destructive">Vendido</Badge>
        )}
        {product.is_featured && !product.is_sold && (
          <Badge className="bg-accent text-accent-foreground">Destacado</Badge>
        )}
      </div>

      {/* Name & Code */}
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl lg:text-4xl">
          {product.name}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Código: {product.code}
        </p>
      </div>

      {/* Price */}
      <div>
        <p className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-foreground sm:text-3xl">
          {formattedPrice}
        </p>
        {product.is_sold && (
          <p className="mt-1 text-sm text-destructive">
            Este producto ya fue vendido
          </p>
        )}
      </div>

      {/* Description */}
      {product.description && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            Descripción
          </h2>
          <p className="mt-2 break-words leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>
      )}

      {/* Specifications */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
          Especificaciones
        </h2>
        
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {product.dimensions && (
            <div className="flex items-start gap-3 rounded-lg border border-border p-3 sm:p-4">
              <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">Dimensiones</p>
                <p className="break-words text-sm text-muted-foreground">{product.dimensions}</p>
              </div>
            </div>
          )}

          {product.materials && (
            <div className="flex items-start gap-3 rounded-lg border border-border p-3 sm:p-4">
              <Layers className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">Materiales</p>
                <p className="break-words text-sm text-muted-foreground">{product.materials}</p>
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div className="flex items-start gap-3 rounded-lg border border-border p-3 sm:col-span-2 sm:p-4">
              <Palette className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Colores disponibles</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span 
                      key={color}
                      className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
