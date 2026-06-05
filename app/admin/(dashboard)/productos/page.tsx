import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { ProductsTable } from '@/components/admin/products-table'
import { ProductOrderBoard } from '@/components/admin/product-order-board'
import type { ProductWithCategory } from '@/lib/types'

interface AdminProductsPageProps {
  searchParams: Promise<{
    vista?: string
  }>
}

export default async function AdminProductsPage({ searchParams }: AdminProductsPageProps) {
  const params = await searchParams
  const isAdvancedView = params.vista !== 'tabla'
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('*, categories(*)')
    .order('display_order', { ascending: true, nullsFirst: false })
    .order('created_at', { ascending: false })

  const allProducts = (products || []) as ProductWithCategory[]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Productos
          </h1>
          <p className="mt-1 text-muted-foreground">
            Gestiona el catálogo de productos
          </p>
        </div>
        <Link href="/admin/productos/nuevo" className="shrink-0">
          <Button className="w-full gap-2 sm:w-auto">
            <Plus className="h-4 w-4" />
            Agregar Producto
          </Button>
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button asChild variant={isAdvancedView ? 'default' : 'outline'} size="sm">
          <Link href="/admin/productos">Vista avanzada</Link>
        </Button>
        <Button asChild variant={!isAdvancedView ? 'default' : 'outline'} size="sm">
          <Link href="/admin/productos?vista=tabla">Vista tabla</Link>
        </Button>
      </div>

      {isAdvancedView ? (
        <ProductOrderBoard products={allProducts} />
      ) : (
        <ProductsTable products={allProducts} />
      )}
    </div>
  )
}
