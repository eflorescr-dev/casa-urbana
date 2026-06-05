import { HeroBanner } from '@/components/home/hero-banner'
import { FeaturedProducts } from '@/components/home/featured-products'
import { HeroActions } from '@/components/home/hero-actions'
import { CategoriesSection } from '@/components/home/categories-section'
import { WhatsAppCTA } from '@/components/home/whatsapp-cta'

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">Casa Urbana</h1>
      <HeroBanner />
      <FeaturedProducts />
      <HeroActions />
      <CategoriesSection />
      <WhatsAppCTA />
    </>
  )
}
