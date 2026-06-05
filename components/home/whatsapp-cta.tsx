import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'
import { getSiteSettings } from '@/lib/get-site-settings'

export async function WhatsAppCTA() {
  const settings = await getSiteSettings()
  const whatsappNumber = `${settings.country_code}${settings.phone}`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(settings.whatsapp_message)}`

  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <MessageCircle className="h-12 w-12 text-primary-foreground/80" />
          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-primary-foreground sm:text-4xl">
            ¿Tienes alguna pregunta?
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Estamos aquí para ayudarte. Contáctanos por WhatsApp y te responderemos lo más pronto posible.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8"
          >
            <Button
              size="lg"
              className="bg-[#25D366] text-white hover:bg-[#128C7E] gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Escríbenos por WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
