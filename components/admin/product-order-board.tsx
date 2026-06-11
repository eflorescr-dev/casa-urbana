'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Check, ChevronDown, ChevronUp, GripVertical, Loader2, Save, RotateCcw, Pencil, Trash2 } from 'lucide-react'
import type { ProductWithCategory } from '@/lib/types'

interface ProductOrderBoardProps {
  products: ProductWithCategory[]
}

export function ProductOrderBoard({ products }: ProductOrderBoardProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [orderedProducts, setOrderedProducts] = useState(products)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    setOrderedProducts(products)
  }, [products])

  const hasChanges = useMemo(() => {
    if (orderedProducts.length !== products.length) return true
    return orderedProducts.some((product, index) => product.id !== products[index]?.id)
  }, [orderedProducts, products])

  const reorderProducts = (fromId: string, toId: string) => {
    if (fromId === toId) return

    setOrderedProducts((prev) => {
      const next = [...prev]
      const fromIndex = next.findIndex((item) => item.id === fromId)
      const toIndex = next.findIndex((item) => item.id === toId)

      if (fromIndex === -1 || toIndex === -1) return prev

      const [movedItem] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, movedItem)
      return next
    })
  }

  const moveProduct = (id: string, direction: 'up' | 'down') => {
    setOrderedProducts((prev) => {
      const next = [...prev]
      const currentIndex = next.findIndex((item) => item.id === id)
      if (currentIndex === -1) return prev

      const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1
      if (targetIndex < 0 || targetIndex >= next.length) return prev

      ;[next[currentIndex], next[targetIndex]] = [next[targetIndex], next[currentIndex]]
      return next
    })
  }

  const deleteProduct = async (id: string) => {
    setIsDeleting(true)
    setError('')
    setSuccess('')

    const supabase = createClient()
    const { error: deleteError } = await supabase.from('products').delete().eq('id', id)

    if (deleteError) {
      setError('No se pudo eliminar el producto.')
      setIsDeleting(false)
      return
    }

    setOrderedProducts((prev) => prev.filter((item) => item.id !== id))
    setDeleteId(null)
    setIsDeleting(false)
    setSuccess('Producto eliminado correctamente.')
    startTransition(() => {
      router.refresh()
    })
  }

  const saveOrder = async () => {
    setIsSaving(true)
    setError('')
    setSuccess('')

    const supabase = createClient()

    const updates = orderedProducts.map((product, index) =>
      supabase
        .from('products')
        .update({ display_order: index + 1 })
        .eq('id', product.id),
    )

    const results = await Promise.all(updates)
    const failed = results.find((result) => result.error)

    if (failed?.error) {
      setError('No se pudo guardar el orden. Intenta nuevamente.')
      setIsSaving(false)
      return
    }

    setSuccess('Orden guardado correctamente.')
    setIsSaving(false)
    startTransition(() => {
      router.refresh()
    })
  }

  return (
    <Card>
      <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>Organizar catálogo</CardTitle>
          <CardDescription>
            Arrastra las tarjetas para reordenar como en un feed. El primer producto aparece primero en el catálogo.
          </CardDescription>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setOrderedProducts(products)
              setError('')
              setSuccess('')
            }}
            disabled={!hasChanges || isSaving || isPending}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Revertir
          </Button>
          <Button type="button" onClick={saveOrder} disabled={!hasChanges || isSaving || isPending}>
            {isSaving || isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Guardando...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Guardar orden
              </>
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">
            <span className="inline-flex items-center gap-1">
              <Check className="h-4 w-4" />
              {success}
            </span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {orderedProducts.map((product, index) => (
            <article
              key={product.id}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.effectAllowed = 'move'
                setDraggedId(product.id)
              }}
              onDragOver={(event) => {
                event.preventDefault()
              }}
              onDrop={(event) => {
                event.preventDefault()
                if (!draggedId) return
                reorderProducts(draggedId, product.id)
                setDraggedId(null)
              }}
              onDragEnd={() => setDraggedId(null)}
              className={cn(
                'group overflow-hidden rounded-xl border border-border bg-card transition-all',
                draggedId === product.id ? 'scale-[0.98] opacity-70' : 'opacity-100',
              )}
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                {product.images?.[0] ? (
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Sin imagen</div>
                )}

                <Badge className="absolute left-2 top-2 bg-black/75 text-white hover:bg-black/75">#{index + 1}</Badge>

                <div className="absolute right-2 top-2 rounded-md bg-black/60 p-1 text-white">
                  <GripVertical className="h-4 w-4" />
                </div>
              </div>

              <div className="space-y-3 p-3">
                <div>
                  <p className="line-clamp-1 text-sm font-semibold text-foreground">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.categories?.name || 'Sin categoría'}</p>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => moveProduct(product.id, 'up')}
                      disabled={index === 0 || isSaving || isPending}
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                      <span className="sr-only">Mover arriba</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => moveProduct(product.id, 'down')}
                      disabled={index === orderedProducts.length - 1 || isSaving || isPending}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                      <span className="sr-only">Mover abajo</span>
                    </Button>
                  </div>

                  <div className="flex items-center gap-1">
                    <p className="text-xs text-muted-foreground">{product.code}</p>
                    <Button asChild type="button" variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      <Link href={`/admin/productos/${product.id}`}>
                        <Pencil className="mr-1 h-3.5 w-3.5" />
                        Editar
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => setDeleteId(product.id)}
                      disabled={isDeleting || isSaving || isPending}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span className="sr-only">Eliminar</span>
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </CardContent>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El producto será eliminado permanentemente del catálogo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteProduct(deleteId)}
              disabled={isDeleting}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {isDeleting ? 'Eliminando...' : 'Eliminar'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}
