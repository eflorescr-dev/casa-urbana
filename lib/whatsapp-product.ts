export function formatProductPrice(price: number): string {
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price)
}

export function buildProductWhatsAppUrl(
  whatsappNumber: string,
  product: { name: string; code: string; price: number; slug: string },
  productUrl?: string
): string {
  const formattedPrice = formatProductPrice(product.price)
  let message = `Hola, me interesa el producto:\n\n*${product.name}*\nCódigo: ${product.code}\nPrecio: ${formattedPrice}`

  if (productUrl) {
    message += `\n\n${productUrl}`
  }

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
