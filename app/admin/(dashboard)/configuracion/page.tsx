import { HeroImageSettings } from '@/components/admin/hero-image-settings'
import { HeroTextSettings } from '@/components/admin/hero-text-settings'
import { ContactSettings } from '@/components/admin/contact-settings'
import { getSiteSettings } from '@/lib/get-site-settings'

export default async function AdminConfigPage() {
  const settings = await getSiteSettings()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Configuración
        </h1>
        <p className="mt-1 text-muted-foreground">
          Información de contacto y configuración del sitio
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ContactSettings settings={settings} />
        <div className="space-y-6 min-w-0">
          <HeroTextSettings
            initialTitleLine1={settings.hero_title_line1}
            initialTitleAccent={settings.hero_title_accent}
            initialDescription={settings.hero_description}
          />
          <HeroImageSettings initialHeroImageUrl={settings.hero_image_url || ''} />
        </div>
      </div>
    </div>
  )
}
