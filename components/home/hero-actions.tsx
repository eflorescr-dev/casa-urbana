import Link from 'next/link'
import { getSiteSettings } from '@/lib/get-site-settings'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export async function HeroActions() {
  const settings = await getSiteSettings()

  return (
    <section className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:py-10 lg:px-8 lg:py-12">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-3xl lg:text-4xl">
          {settings.hero_title_line1}
          <br />
          <span className="text-accent">{settings.hero_title_accent}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-pretty text-muted-foreground sm:mt-4 sm:text-base">
          {settings.hero_description}
        </p>
        <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
          <Link href="/catalogo" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
            >
              Explorar Catálogo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/contacto" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Contáctanos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
