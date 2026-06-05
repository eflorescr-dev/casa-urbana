import {
  LayoutDashboard,
  Package,
  FolderOpen,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export type AdminNavItem = {
  name: string
  href: string
  icon: LucideIcon
}

export const adminNavigation: AdminNavItem[] = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Productos', href: '/admin/productos', icon: Package },
  { name: 'Categorías', href: '/admin/categorias', icon: FolderOpen },
  { name: 'Configuración', href: '/admin/configuracion', icon: Settings },
]
