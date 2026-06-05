'use client'

import { useState } from 'react'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'

interface CatalogSidebarProps {
  children: React.ReactNode
  hasActiveFilters?: boolean
}

export function CatalogSidebar({ children, hasActiveFilters }: CatalogSidebarProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="lg:hidden">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="mb-4 w-full justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Filtros y orden
                {hasActiveFilters && (
                  <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">
                    Activos
                  </span>
                )}
              </span>
              <ChevronDown
                className={cn('h-4 w-4 transition-transform', open && 'rotate-180')}
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-6 pb-2">
            {children}
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div className="hidden space-y-6 lg:block">{children}</div>
    </>
  )
}
