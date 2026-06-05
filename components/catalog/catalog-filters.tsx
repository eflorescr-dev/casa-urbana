'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Category } from '@/lib/types'

interface CatalogFiltersProps {
  categories: Category[]
  selectedCategory?: string
  selectedOrder?: string
}

const orderOptions = [
  { value: '', label: 'Más recientes' },
  { value: 'price_asc', label: 'Precio: menor a mayor' },
  { value: 'price_desc', label: 'Precio: mayor a menor' },
  { value: 'name_asc', label: 'Nombre: A-Z' },
]

export function CatalogFilters({ 
  categories, 
  selectedCategory,
  selectedOrder = '',
}: CatalogFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const updateFilter = (key: string, value: string) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString())
      
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      
      router.push(`/catalogo?${params.toString()}`)
    })
  }

  const clearAllFilters = () => {
    startTransition(() => {
      router.push('/catalogo')
    })
  }

  const hasActiveFilters = selectedCategory || selectedOrder

  return (
    <div className={cn('space-y-6', isPending && 'opacity-60')}>
      {/* Categories */}
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          Categorías
        </h3>
        <div className="space-y-1">
          <button
            onClick={() => updateFilter('categoria', '')}
            className={cn(
              'block w-full rounded-md px-3 py-2 text-left text-sm transition-colors',
              !selectedCategory
                ? 'bg-accent text-accent-foreground font-medium'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            Todas las categorías
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => updateFilter('categoria', category.slug)}
              className={cn(
                'block w-full rounded-md px-3 py-2 text-left text-sm transition-colors',
                selectedCategory === category.slug
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Order */}
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          Ordenar por
        </h3>
        <div className="space-y-1">
          {orderOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateFilter('orden', option.value)}
              className={cn(
                'block w-full rounded-md px-3 py-2 text-left text-sm transition-colors',
                selectedOrder === option.value
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={clearAllFilters}
        >
          Limpiar filtros
        </Button>
      )}
    </div>
  )
}
