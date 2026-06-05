'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { adminNavigation } from '@/lib/admin-navigation'
import { ExternalLink } from 'lucide-react'

interface AdminNavLinksProps {
  onNavigate?: () => void
  showViewSite?: boolean
}

export function AdminNavLinks({ onNavigate, showViewSite = true }: AdminNavLinksProps) {
  const pathname = usePathname()

  return (
    <>
      <nav className="space-y-1">
        {adminNavigation.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/admin' && pathname.startsWith(item.href))

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {showViewSite && (
        <div className="mt-4 border-t border-border pt-4">
          <Link
            href="/"
            target="_blank"
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ExternalLink className="h-5 w-5 shrink-0" />
            Ver sitio
          </Link>
        </div>
      )}
    </>
  )
}
