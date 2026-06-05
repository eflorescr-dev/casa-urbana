import Image from 'next/image'
import { getSiteSettings } from '@/lib/get-site-settings'

export async function HeroBanner() {
  const settings = await getSiteSettings()
  const heroImageUrl = settings.hero_image_url

  return (
    <section className="relative bg-secondary">
      <div className="relative mx-auto aspect-[16/9] max-h-[min(52vh,420px)] w-full max-w-7xl overflow-hidden sm:aspect-[21/9] sm:max-h-[380px] lg:rounded-b-2xl lg:px-8">
        <div className="relative h-full w-full overflow-hidden lg:rounded-b-2xl">
          {heroImageUrl ? (
            <Image
              src={heroImageUrl}
              alt="Casa Urbana"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-secondary via-muted to-accent/10" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/10" />

        </div>
      </div>
    </section>
  )
}
