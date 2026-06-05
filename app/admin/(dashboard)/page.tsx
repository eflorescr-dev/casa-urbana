import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, FolderOpen, Star, Eye, Settings } from 'lucide-react'
import Link from 'next/link'
import { DashboardFeaturedProducts } from '@/components/admin/dashboard-featured-products'
import { FEATURED_PRODUCTS_HOME_LIMIT } from '@/lib/featured-products.constants'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  // Get stats
  const [
    { count: totalProducts },
    { count: featuredProducts },
    { count: visibleProducts },
    { count: totalCategories },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_featured', true),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_visible', true),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
  ])

  const stats = [
    {
      title: 'Total Productos',
      value: totalProducts || 0,
      description: 'Productos en el catálogo',
      icon: Package,
      href: '/admin/productos',
    },
    {
      title: 'Productos Destacados',
      value: featuredProducts || 0,
      description: `Hasta ${FEATURED_PRODUCTS_HOME_LIMIT} en inicio`,
      icon: Star,
      href: '/admin/productos?destacados=true',
    },
    {
      title: 'Productos Visibles',
      value: visibleProducts || 0,
      description: 'Visibles en el catálogo',
      icon: Eye,
      href: '/admin/productos?visibles=true',
    },
    {
      title: 'Categorías',
      value: totalCategories || 0,
      description: 'Categorías de productos',
      icon: FolderOpen,
      href: '/admin/categorias',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Bienvenido al panel de administración de Casa Urbana
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
          <CardDescription>
            Administra tu catálogo de productos
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/admin/productos/nuevo"
            className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">Agregar Producto</p>
              <p className="text-sm text-muted-foreground">Crear nuevo producto</p>
            </div>
          </Link>
          <Link
            href="/admin/categorias"
            className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <FolderOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">Gestionar Categorías</p>
              <p className="text-sm text-muted-foreground">Agregar o editar categorías</p>
            </div>
          </Link>
          <Link
            href="/admin/configuracion"
            className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">Configuración</p>
              <p className="text-sm text-muted-foreground">Hero, contacto e imagen</p>
            </div>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">Ver Sitio</p>
              <p className="text-sm text-muted-foreground">Abrir sitio público</p>
            </div>
          </Link>
        </CardContent>
      </Card>

      <DashboardFeaturedProducts />
    </div>
  )
}
