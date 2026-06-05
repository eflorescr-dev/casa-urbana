'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MessageCircle, QrCode, Link as LinkIcon, Check } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import {
  WhatsappShareButton,
  FacebookShareButton,
  TwitterShareButton,
  WhatsappIcon,
  FacebookIcon,
  XIcon,
} from 'react-share'
import type { ProductWithCategory } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface ProductActionsProps {
  product: ProductWithCategory
  whatsappNumber: string
  productUrl: string
}

export function ProductActions({ product, whatsappNumber, productUrl }: ProductActionsProps) {
  const [showQR, setShowQR] = useState(false)
  const [copied, setCopied] = useState(false)

  const formattedPrice = new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(product.price)

  const whatsappMessage = `Hola, me interesa el producto:\n\n*${product.name}*\nCódigo: ${product.code}\nPrecio: ${formattedPrice}\n\nEnlace: ${productUrl}`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const shareTitle = `${product.name} - Casa Urbana`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(productUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card p-4 sm:p-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <Button
          size="lg"
          className="h-12 w-full gap-2 bg-[#25D366] text-base text-white hover:bg-[#128C7E] sm:h-11"
          disabled={product.is_sold}
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          {product.is_sold ? 'Producto Vendido' : 'Consultar por WhatsApp'}
        </Button>
      </a>

      <div className="space-y-3 border-t border-border pt-4">
        <span className="block text-sm font-medium text-foreground">Compartir</span>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-3">
          <WhatsappShareButton url={productUrl} title={shareTitle}>
            <WhatsappIcon size={40} round />
          </WhatsappShareButton>
          <FacebookShareButton url={productUrl}>
            <FacebookIcon size={40} round />
          </FacebookShareButton>
          <TwitterShareButton url={productUrl} title={shareTitle}>
            <XIcon size={40} round />
          </TwitterShareButton>

          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 shrink-0 rounded-full"
            onClick={copyToClipboard}
            aria-label="Copiar enlace"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <LinkIcon className="h-4 w-4" />
            )}
          </Button>

          <Dialog open={showQR} onOpenChange={setShowQR}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 shrink-0 rounded-full"
                aria-label="Ver código QR"
              >
                <QrCode className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Código QR</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col items-center gap-4 py-2 sm:py-4">
                <div className="rounded-lg bg-white p-4">
                  <QRCodeSVG value={productUrl} size={180} level="H" includeMargin />
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  Escanea este código para ver el producto en tu dispositivo móvil
                </p>
                <p className="max-w-full break-all px-2 text-center text-xs text-muted-foreground">
                  {productUrl}
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  )
}
