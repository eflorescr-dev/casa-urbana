import { Lamp, Package, Sparkles, Recycle, type LucideIcon } from 'lucide-react'

const iconBySlug: Record<string, LucideIcon> = {
  decoracion: Lamp,
  'muebles-nuevos': Sparkles,
  'muebles-usados': Recycle,
}

export function getCategoryIcon(slug: string, className = 'h-8 w-8') {
  const Icon = iconBySlug[slug] ?? Package
  return <Icon className={className} />
}
