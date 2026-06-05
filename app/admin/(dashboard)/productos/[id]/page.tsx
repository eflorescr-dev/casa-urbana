import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ProductForm } from '@/components/admin/product-form'
import type { Category, Product } from '@/lib/types'

interface EditProductPageProps {
  params: Promise<{ id: string }>
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params
  const supabase = await createClient()
  
  const [
    { data: product },
    { data: categories },
  ] = await Promise.all([
    supabase.from('products').select('*').eq('id', id).single(),
    supabase.from('categories').select('*').order('name'),
  ])

  if (!product) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-foreground">
          Editar Producto
        </h1>
        <p className="mt-1 text-muted-foreground">
          Modifica la información del producto
        </p>
      </div>

      <ProductForm 
        product={product as Product} 
        categories={(categories || []) as Category[]} 
      />
    </div>
  )
}
