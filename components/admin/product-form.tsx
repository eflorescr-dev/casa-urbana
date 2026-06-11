'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { AlertCircle, Loader2, Upload, X, ArrowLeft, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import type { Category, Product } from '@/lib/types'
import { FEATURED_PRODUCTS_HOME_LIMIT } from '@/lib/featured-products.constants'
import { generateSlug, sanitizeSlug } from '@/lib/slug'

interface ProductFormProps {
  product?: Product
  categories: Category[]
}

function generateCode(): string {
  const prefix = 'CU'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${prefix}-${timestamp}${random}`
}

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const [images, setImages] = useState<string[]>(product?.images || [])
  const [isUploading, setIsUploading] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const [formData, setFormData] = useState({
    name: product?.name || '',
    code: product?.code || generateCode(),
    slug: product?.slug || '',
    description: product?.description || '',
    price: product?.price?.toString() || '',
    display_order: product?.display_order?.toString() || '',
    category_id: product?.category_id || '',
    dimensions: product?.dimensions || '',
    materials: product?.materials || '',
    colors: product?.colors?.join(', ') || '',
    is_featured: product?.is_featured || false,
    is_visible: product?.is_visible ?? true,
    is_sold: product?.is_sold || false,
  })

  const handleNameChange = (name: string) => {
    setFormData(prev => ({
      ...prev,
      name,
      slug: product ? prev.slug : generateSlug(name),
    }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setError('')

    try {
      const supabase = createClient()
      const newImages: string[] = []

      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `products/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, file)

        if (uploadError) {
          console.error('Upload error:', uploadError)
          continue
        }

        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        newImages.push(publicUrl)
      }

      setImages(prev => [...prev, ...newImages])
    } catch (err) {
      console.error('Error uploading images:', err)
      setError('Error al subir las imágenes. Por favor, intenta de nuevo.')
    } finally {
      setIsUploading(false)
    }
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const moveImage = (index: number, direction: 'left' | 'right') => {
    setImages((prev) => {
      const targetIndex = direction === 'left' ? index - 1 : index + 1
      if (targetIndex < 0 || targetIndex >= prev.length) return prev

      const next = [...prev]
      ;[next[index], next[targetIndex]] = [next[targetIndex], next[index]]
      return next
    })
  }

  const handleDelete = async () => {
    if (!product) return

    setIsDeleting(true)
    setError('')

    const supabase = createClient()
    const { error: deleteError } = await supabase.from('products').delete().eq('id', product.id)

    if (deleteError) {
      setError('No se pudo eliminar el producto.')
      setIsDeleting(false)
      return
    }

    startTransition(() => {
      router.push('/admin/productos')
      router.refresh()
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.name || !formData.code || !formData.price) {
      setError('Por favor, completa los campos requeridos.')
      return
    }

    const parsedDisplayOrder =
      formData.display_order.trim() === ''
        ? null
        : Number.parseInt(formData.display_order, 10)

    if (parsedDisplayOrder !== null && (!Number.isInteger(parsedDisplayOrder) || parsedDisplayOrder < 1)) {
      setError('La posición en catálogo debe ser un número entero mayor a 0.')
      return
    }

    const supabase = createClient()

    const productData = {
      name: formData.name,
      code: formData.code,
      slug: sanitizeSlug(formData.slug || formData.name),
      description: formData.description || null,
      price: parseFloat(formData.price),
      display_order: parsedDisplayOrder,
      category_id: formData.category_id || null,
      images,
      dimensions: formData.dimensions || null,
      materials: formData.materials || null,
      colors: formData.colors ? formData.colors.split(',').map(c => c.trim()).filter(Boolean) : null,
      is_featured: formData.is_featured,
      is_visible: formData.is_visible,
      is_sold: formData.is_sold,
    }

    try {
      if (product) {
        const { error: updateError } = await supabase
          .from('products')
          .update(productData)
          .eq('id', product.id)

        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase
          .from('products')
          .insert(productData)

        if (insertError) throw insertError
      }

      startTransition(() => {
        router.push('/admin/productos')
        router.refresh()
      })
    } catch (err: any) {
      console.error('Error saving product:', err)
      if (err?.code === '23505') {
        setError('Ya existe un producto con ese código o slug.')
      } else {
        setError('Error al guardar el producto. Por favor, intenta de nuevo.')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 space-y-6">
      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Información del Producto</CardTitle>
            <CardDescription>Datos principales del producto</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Sofá moderno gris"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Código *</Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value }))}
                  placeholder="CU-001"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                  placeholder="sofa-moderno-gris"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Precio (Colones) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="299.00"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoría</Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) => setFormData(prev => ({ ...prev, category_id: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe el producto..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Status */}
        <Card>
          <CardHeader>
            <CardTitle>Estado</CardTitle>
            <CardDescription>Visibilidad del producto</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="display_order">Posición en catálogo</Label>
              <Input
                id="display_order"
                type="number"
                min="1"
                step="1"
                value={formData.display_order}
                onChange={(e) => setFormData(prev => ({ ...prev, display_order: e.target.value }))}
                placeholder="1"
              />
              <p className="text-sm text-muted-foreground">
                Menor número aparece primero. Déjalo vacío para orden automático.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="is_visible">Visible</Label>
                <p className="text-sm text-muted-foreground">
                  Mostrar en el catálogo
                </p>
              </div>
              <Switch
                id="is_visible"
                checked={formData.is_visible}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_visible: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="is_featured">Destacado en inicio</Label>
                <p className="text-sm text-muted-foreground">
                  Hasta {FEATURED_PRODUCTS_HOME_LIMIT} en la página de inicio
                </p>
              </div>
              <Switch
                id="is_featured"
                checked={formData.is_featured}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_featured: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="is_sold">Vendido</Label>
                <p className="text-sm text-muted-foreground">
                  Marcar como vendido
                </p>
              </div>
              <Switch
                id="is_sold"
                checked={formData.is_sold}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_sold: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Specifications */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Especificaciones</CardTitle>
            <CardDescription>Detalles técnicos del producto</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dimensions">Dimensiones</Label>
                <Input
                  id="dimensions"
                  value={formData.dimensions}
                  onChange={(e) => setFormData(prev => ({ ...prev, dimensions: e.target.value }))}
                  placeholder="200cm x 90cm x 85cm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="materials">Materiales</Label>
                <Input
                  id="materials"
                  value={formData.materials}
                  onChange={(e) => setFormData(prev => ({ ...prev, materials: e.target.value }))}
                  placeholder="Madera, Tela"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="colors">Colores (separados por coma)</Label>
              <Input
                id="colors"
                value={formData.colors}
                onChange={(e) => setFormData(prev => ({ ...prev, colors: e.target.value }))}
                placeholder="Gris, Negro, Beige"
              />
            </div>
          </CardContent>
        </Card>

        {/* Images */}
        <Card>
          <CardHeader>
            <CardTitle>Imágenes</CardTitle>
            <CardDescription>Ordena las fotos. La primera se muestra como principal.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {images.map((image, index) => (
                <div key={index} className="group relative aspect-square overflow-hidden rounded-md bg-muted">
                  <Image
                    src={image}
                    alt={`Imagen ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="100px"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-1 top-1 rounded-full bg-destructive p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>

                  <div className="absolute bottom-1 left-1 right-1 flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(index, 'left')}
                      disabled={index === 0}
                      className="rounded-full bg-black/70 p-1 text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Mover imagen a la izquierda"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>

                    <span className="rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
                      {index === 0 ? 'Principal' : `#${index + 1}`}
                    </span>

                    <button
                      type="button"
                      onClick={() => moveImage(index, 'right')}
                      disabled={index === images.length - 1}
                      className="rounded-full bg-black/70 p-1 text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Mover imagen a la derecha"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Label htmlFor="images" className="cursor-pointer">
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-6 transition-colors hover:border-accent">
                  {isUploading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-muted-foreground" />
                      <span className="mt-2 text-sm text-muted-foreground">
                        Subir imágenes
                      </span>
                    </>
                  )}
                </div>
                <Input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                />
              </Label>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Link href="/admin/productos" className="w-full sm:w-auto">
            <Button type="button" variant="outline" className="w-full gap-2 sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              Cancelar
            </Button>
          </Link>
          <Button type="submit" disabled={isPending || isUploading || isDeleting} className="w-full sm:w-auto">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Guardando...
              </>
            ) : (
              product ? 'Guardar Cambios' : 'Crear Producto'
            )}
          </Button>
        </div>

        {product && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive sm:w-auto"
                disabled={isPending || isUploading || isDeleting}
              >
                <Trash2 className="h-4 w-4" />
                Eliminar producto
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
                <AlertDialogDescription>
                  Se eliminará permanentemente &quot;{product.name}&quot;. Esta acción no se puede deshacer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isDeleting}>Cancelar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-destructive text-white hover:bg-destructive/90"
                >
                  {isDeleting ? 'Eliminando...' : 'Eliminar'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </form>
  )
}
