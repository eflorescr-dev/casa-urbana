import { Suspense } from 'react'
import type { Metadata } from 'next'
import { CatalogGrid } from '@/components/catalog/catalog-grid'
import { CatalogMobileBar } from '@/components/catalog/catalog-mobile-bar'
import { getCategories } from '@/lib/get-categories'

export const metadata: Metadata = {
  title: 'Catálogo',
  description: 'Explora todo nuestro inventario disponible en Casa Urbana.',
}

interface CatalogPageProps {
  searchParams: Promise<{
    categoria?: string
    buscar?: string
    orden?: string
  }>
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams
  const allCategories = await getCategories()

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 lg:px-8">
          <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Catálogo
          </h1>
          <p className="mt-2 text-muted-foreground">
            Todo lo que tenemos disponible
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <CatalogMobileBar
            categories={allCategories}
            selectedCategory={params.categoria}
            selectedOrder={params.orden}
            searchDefault={params.buscar}
          />

          <main className="min-w-0 flex-1">
            <Suspense 
              fallback={
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="aspect-square animate-pulse rounded-lg bg-muted" />
                  ))}
                </div>
              }
            >
              <CatalogGrid 
                categorySlug={params.categoria}
                searchQuery={params.buscar}
                orderBy={params.orden}
              />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  )
}
