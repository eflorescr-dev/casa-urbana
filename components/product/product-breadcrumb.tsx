import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import type { ProductWithCategory } from '@/lib/types'

interface ProductBreadcrumbProps {
  product: ProductWithCategory
}

export function ProductBreadcrumb({ product }: ProductBreadcrumbProps) {
  return (
    <nav
      className="border-b border-border bg-card"
      aria-label="Ruta de navegación"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:py-3.5 lg:px-8">
        <ol className="flex min-w-0 items-center gap-1.5 overflow-x-auto text-sm [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-2 [&::-webkit-scrollbar]:hidden">
          <li className="shrink-0">
            <Link
              href="/"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Home className="h-4 w-4" />
              <span className="sr-only">Inicio</span>
            </Link>
          </li>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <li className="shrink-0">
            <Link
              href="/catalogo"
              className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
            >
              Catálogo
            </Link>
          </li>
          {product.categories && (
            <>
              <ChevronRight
                className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block"
                aria-hidden
              />
              <li className="hidden shrink-0 sm:block">
                <Link
                  href={`/catalogo?categoria=${product.categories.slug}`}
                  className="max-w-[140px] truncate text-muted-foreground transition-colors hover:text-foreground md:max-w-none"
                >
                  {product.categories.name}
                </Link>
              </li>
            </>
          )}
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <li className="min-w-0 truncate font-medium text-foreground">
            {product.name}
          </li>
        </ol>
      </div>
    </nav>
  )
}
