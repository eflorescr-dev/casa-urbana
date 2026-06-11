import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export const SITE_LOGO = '/logo-casa-urbana.png'

interface LogoProps {
  className?: string
  imageClassName?: string
  priority?: boolean
}

export function Logo({ className, imageClassName, priority = false }: LogoProps) {
  return (
    <Link href="/" className={cn('inline-flex items-center', className)} aria-label="Casa Urbana - Inicio">
      <span
        className={cn(
          'relative block w-20 sm:w-24',
          imageClassName
        )}
        style={{ aspectRatio: '2171 / 1206' }}
      >
        <Image
          src={SITE_LOGO}
          alt="Casa Urbana"
          fill
          priority={priority}
          sizes="(max-width: 640px) 80px, 96px"
          className="object-contain object-left"
        />
      </span>
    </Link>
  )
}
