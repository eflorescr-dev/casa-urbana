import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getSiteSettings } from '@/lib/get-site-settings'

export const metadata = {
  title: 'Contacto | Casa Urbana',
  description: 'Contáctanos por WhatsApp, correo electrónico o visítanos en nuestra tienda.',
}

export default async function ContactoPage() {
  const settings = await getSiteSettings()
  const whatsappNumber = `${settings.country_code}${settings.phone}`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(settings.whatsapp_message)}`
  const formattedPhone = `+${settings.country_code} ${settings.phone}`
  const locationParts = [settings.address, settings.city].filter(Boolean)
  const mapsQuery = [...locationParts, settings.country].filter(Boolean).join(', ')

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Contáctanos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Estamos para ayudarte. Elige la forma que prefieras para comunicarte con nosotros.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {/* WhatsApp */}
          {settings.phone && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-[#25D366]/40 hover:bg-[#25D366]/5 sm:p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
                <MessageCircle className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-foreground">WhatsApp</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Escríbenos y te respondemos rápido
              </p>
              <span className="mt-4 text-sm font-medium text-[#25D366]">
                {formattedPhone}
              </span>
            </a>
          )}

          {/* Correo */}
          {settings.email && (
            <a
              href={`mailto:${settings.email}`}
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/40 hover:bg-primary/5 sm:p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-foreground">Correo electrónico</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Para consultas o cotizaciones
              </p>
              <span className="mt-4 max-w-full break-all px-2 text-sm font-medium text-primary">
                {settings.email}
              </span>
            </a>
          )}

          {/* Dirección */}
          {(settings.address || settings.city || settings.country) && (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/40 hover:bg-primary/5 sm:col-span-2 sm:p-8 lg:col-span-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-foreground">Visítanos</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {locationParts.join(', ') || settings.country}
              </p>
              <span className="mt-4 text-sm font-medium text-primary">
                {settings.country}
              </span>
            </a>
          )}
        </div>

        {/* CTA WhatsApp */}
        {settings.phone && (
          <div className="mx-auto mt-16 max-w-xl text-center">
            <div className="rounded-2xl bg-primary/5 p-8">
              <Clock className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-xl font-semibold text-foreground">
                Respuesta rápida
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                La forma más rápida de contactarnos es por WhatsApp. Te respondemos en minutos.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block"
              >
                <Button size="lg" className="w-full gap-2 bg-[#25D366] text-white hover:bg-[#128C7E] sm:w-auto">
                  <MessageCircle className="h-5 w-5" />
                  Escríbenos por WhatsApp
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
