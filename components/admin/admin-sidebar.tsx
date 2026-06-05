'use client'

import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { AdminNavLinks } from '@/components/admin/admin-nav-links'

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:block">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-foreground">
              Casa Urbana
            </span>
          </Link>
        </div>

        <div className="flex-1 p-4">
          <AdminNavLinks showViewSite={false} />
        </div>

        <div className="border-t border-border p-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ExternalLink className="h-5 w-5" />
            Ver sitio
          </Link>
        </div>
      </div>
    </aside>
  )
}
