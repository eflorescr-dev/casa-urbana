import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, ArrowRight, Pencil } from 'lucide-react'
import { getFeaturedProductsForHome } from '@/lib/get-featured-products'
import { FEATURED_PRODUCTS_HOME_LIMIT } from '@/lib/featured-products.constants'

export async function DashboardFeaturedProducts() {
  const featuredProducts = await getFeaturedProductsForHome()

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-accent" />
            Destacados en el inicio
          </CardTitle>
          <CardDescription>
            {featuredProducts.length} de {FEATURED_PRODUCTS_HOME_LIMIT} espacios usados en la página
            principal (orden por prioridad del catálogo).
          </CardDescription>
        </div>
        <Button asChild variant="outline" size="sm" className="shrink-0">
          <Link href="/admin/productos?vista=tabla">
            Gestionar productos
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {featuredProducts.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
            No hay productos destacados. Marca productos como &quot;Destacado&quot; al editarlos.
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {featuredProducts.map((product, index) => (
              <li
                key={product.id}
                className="overflow-hidden rounded-lg border border-border bg-muted/30"
              >
                <div className="relative aspect-square bg-muted">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, 20vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                      Sin imagen
                    </div>
                  )}
                  <Badge className="absolute left-2 top-2 bg-black/75 text-white hover:bg-black/75">
                    #{index + 1}
                  </Badge>
                </div>
                <div className="space-y-2 p-2.5 sm:p-3">
                  <p className="line-clamp-2 text-xs font-medium leading-snug text-foreground sm:text-sm">
                    {product.name}
                  </p>
                  <Button asChild variant="ghost" size="sm" className="h-8 w-full px-2 text-xs">
                    <Link href={`/admin/productos/${product.id}`}>
                      <Pencil className="mr-1 h-3 w-3" />
                      Editar
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {featuredProducts.length >= FEATURED_PRODUCTS_HOME_LIMIT && (
          <p className="mt-4 text-xs text-muted-foreground">
            Solo se muestran los primeros {FEATURED_PRODUCTS_HOME_LIMIT} destacados en el inicio. Ajusta
            el orden en Productos → vista avanzada si quieres cambiar cuáles aparecen.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
