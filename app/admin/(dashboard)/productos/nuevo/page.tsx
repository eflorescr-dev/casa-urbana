import { createClient } from '@/lib/supabase/server'
import { ProductForm } from '@/components/admin/product-form'
import type { Category } from '@/lib/types'

export default async function NewProductPage() {
  const supabase = await createClient()
  
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-foreground">
          Nuevo Producto
        </h1>
        <p className="mt-1 text-muted-foreground">
          Completa la información del producto
        </p>
      </div>

      <ProductForm categories={(categories || []) as Category[]} />
    </div>
  )
}
