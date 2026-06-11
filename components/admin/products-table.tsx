'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getProductPath } from '@/lib/slug'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
import { MoreHorizontal, Pencil, Trash2, Eye, EyeOff, Star, StarOff, ExternalLink } from 'lucide-react'
import type { ProductWithCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ProductsTableProps {
  products: ProductWithCategory[]
}

export function ProductsTable({ products }: ProductsTableProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [actionError, setActionError] = useState('')

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price)
  }

  const toggleVisibility = async (id: string, currentValue: boolean) => {
    const supabase = createClient()
    const { error } = await supabase
      .from('products')
      .update({ is_visible: !currentValue })
      .eq('id', id)

    if (error) {
      setActionError('No se pudo actualizar la visibilidad del producto.')
      return
    }

    setActionError('')
    
    startTransition(() => {
      router.refresh()
    })
  }

  const toggleFeatured = async (id: string, currentValue: boolean) => {
    const supabase = createClient()
    const { error } = await supabase
      .from('products')
      .update({ is_featured: !currentValue })
      .eq('id', id)

    if (error) {
      setActionError('No se pudo actualizar el estado destacado del producto.')
      return
    }

    setActionError('')
    
    startTransition(() => {
      router.refresh()
    })
  }

  const deleteProduct = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) {
      setActionError('No se pudo eliminar el producto.')
      return
    }

    setActionError('')
    
    setDeleteId(null)
    startTransition(() => {
      router.refresh()
    })
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16">
        <p className="text-lg font-medium text-foreground">No hay productos</p>
        <p className="mt-1 text-muted-foreground">
          Comienza agregando tu primer producto
        </p>
        <Link href="/admin/productos/nuevo" className="mt-4">
          <Button>Agregar Producto</Button>
        </Link>
      </div>
    )
  }

  return (
    <>
      {actionError && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {actionError}
        </div>
      )}

      <div className={cn('overflow-x-auto rounded-lg border border-border bg-card', isPending && 'opacity-60')}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Imagen</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead className="w-24">Orden</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, index) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="relative h-12 w-12 overflow-hidden rounded-md bg-muted">
                    {product.images?.[0] ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        CU
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Código: {product.code}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">#{product.display_order ?? index + 1}</Badge>
                </TableCell>
                <TableCell>
                  {product.categories?.name || '—'}
                </TableCell>
                <TableCell>{formatPrice(product.price)}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {product.is_featured && (
                      <Badge variant="secondary" className="text-xs">
                        Destacado
                      </Badge>
                    )}
                    {product.is_sold && (
                      <Badge variant="destructive" className="text-xs">
                        Vendido
                      </Badge>
                    )}
                    {!product.is_visible && (
                      <Badge variant="outline" className="text-xs">
                        Oculto
                      </Badge>
                    )}
                    {product.is_visible && !product.is_sold && !product.is_featured && (
                      <Badge variant="secondary" className="text-xs">
                        Visible
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Acciones</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/productos/${product.id}`}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Editar
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={getProductPath(product.slug)} target="_blank">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Ver en sitio
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => toggleVisibility(product.id, product.is_visible)}>
                        {product.is_visible ? (
                          <>
                            <EyeOff className="mr-2 h-4 w-4" />
                            Ocultar
                          </>
                        ) : (
                          <>
                            <Eye className="mr-2 h-4 w-4" />
                            Mostrar
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toggleFeatured(product.id, product.is_featured)}>
                        {product.is_featured ? (
                          <>
                            <StarOff className="mr-2 h-4 w-4" />
                            Quitar destacado
                          </>
                        ) : (
                          <>
                            <Star className="mr-2 h-4 w-4" />
                            Destacar
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => setDeleteId(product.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El producto será eliminado permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteProduct(deleteId)}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
