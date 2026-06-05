'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Thumbs } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { cn } from '@/lib/utils'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/thumbs'

interface ProductGalleryProps {
  images: string[]
  name: string
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null)
  const [isMobile, setIsMobile] = useState(true)
  const hasImages = images && images.length > 0

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)')
    const update = () => setIsMobile(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  if (!hasImages) {
    return (
      <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted sm:aspect-square">
        <div className="flex h-full items-center justify-center">
          <span className="font-[family-name:var(--font-playfair)] text-5xl text-muted-foreground/30 sm:text-6xl">
            CU
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-w-0 space-y-3 sm:space-y-4">
      <Swiper
        modules={[Navigation, Pagination, Thumbs]}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        navigation={!isMobile}
        pagination={{ clickable: true, dynamicBullets: true }}
        className={cn(
          'product-gallery-main aspect-[4/5] w-full overflow-hidden rounded-lg bg-muted sm:aspect-square',
          isMobile && 'product-gallery-main--mobile'
        )}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              <Image
                src={image}
                alt={`${name} - Imagen ${index + 1}`}
                fill
                className="object-contain p-1 sm:object-cover sm:p-0"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                priority={index === 0}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {images.length > 1 && (
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          spaceBetween={8}
          slidesPerView={3.5}
          breakpoints={{
            480: { slidesPerView: 4 },
            640: { slidesPerView: 5 },
            1024: { slidesPerView: 4 },
          }}
          watchSlidesProgress
          className="product-gallery-thumbs cursor-pointer"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} className="!w-auto">
              <div className="relative aspect-square w-[4.5rem] overflow-hidden rounded-md border border-border bg-muted sm:w-20">
                <Image
                  src={image}
                  alt={`${name} - Miniatura ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  )
}
