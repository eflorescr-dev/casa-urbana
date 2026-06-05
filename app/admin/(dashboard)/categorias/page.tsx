import { createClient } from '@/lib/supabase/server'
import { CategoriesManager } from '@/components/admin/categories-manager'
import type { Category } from '@/lib/types'

export default async function AdminCategoriesPage() {
  const supabase = await createClient()

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-foreground">
          Categorías
        </h1>
        <p className="mt-1 text-muted-foreground">
          Gestiona las categorías de productos
        </p>
      </div>

      <CategoriesManager categories={(categories || []) as Category[]} />
    </div>
  )
}
