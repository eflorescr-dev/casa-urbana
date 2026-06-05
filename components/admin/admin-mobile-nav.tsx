'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { AdminNavLinks } from '@/components/admin/admin-nav-links'

export function AdminMobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(100vw-2rem,18rem)] p-0">
        <SheetHeader className="border-b border-border px-4 py-4 text-left">
          <SheetTitle className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
            <Link href="/admin" onClick={() => setOpen(false)}>
              Casa Urbana
            </Link>
          </SheetTitle>
        </SheetHeader>
        <div className="p-4">
          <AdminNavLinks onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
