'use client'

import { CatalogSearch } from '@/components/catalog/catalog-search'
import { CatalogSidebar } from '@/components/catalog/catalog-sidebar'
import { CatalogFilters } from '@/components/catalog/catalog-filters'
import type { Category } from '@/lib/types'

interface CatalogMobileBarProps {
  categories: Category[]
  selectedCategory?: string
  selectedOrder?: string
  searchDefault?: string
}

export function CatalogMobileBar({
  categories,
  selectedCategory,
  selectedOrder,
  searchDefault,
}: CatalogMobileBarProps) {
  const hasActiveFilters = Boolean(selectedCategory || selectedOrder)

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="lg:sticky lg:top-20">
        <CatalogSearch defaultValue={searchDefault} />
        <CatalogSidebar hasActiveFilters={hasActiveFilters}>
          <CatalogFilters
            categories={categories}
            selectedCategory={selectedCategory}
            selectedOrder={selectedOrder}
          />
        </CatalogSidebar>
      </div>
    </aside>
  )
}
