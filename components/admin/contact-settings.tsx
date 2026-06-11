'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Save, Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react'
import { TikTokIcon } from '@/components/icons/tiktok-icon'
import type { SiteSettings } from '@/lib/types'

interface ContactSettingsProps {
  settings: SiteSettings
}

export function ContactSettings({ settings }: ContactSettingsProps) {
  const [form, setForm] = useState({
    country_code: settings.country_code,
    phone: settings.phone,
    email: settings.email,
    address: settings.address,
    city: settings.city,
    country: settings.country,
    instagram_url: settings.instagram_url,
    tiktok_url: settings.tiktok_url,
    whatsapp_message: settings.whatsapp_message,
  })
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    setError('')
    setMessage('')

    try {
      const supabase = createClient()
      const { error: saveError } = await supabase
        .from('site_settings')
        .upsert({ id: 'main', ...form })

      if (saveError) throw saveError
      setMessage('Configuración guardada correctamente.')
    } catch {
      setError('No se pudo guardar la configuración.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            WhatsApp y Teléfono
          </CardTitle>
          <CardDescription>
            Número de contacto principal
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="country_code">Código país</Label>
              <div className="flex items-center gap-1">
                <span className="text-sm text-muted-foreground">+</span>
                <Input
                  id="country_code"
                  value={form.country_code}
                  onChange={(e) => update('country_code', e.target.value)}
                  placeholder="506"
                />
              </div>
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="60110424"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsapp_message" className="flex items-center gap-1.5">
              <MessageCircle className="h-3.5 w-3.5" />
              Mensaje predeterminado de WhatsApp
            </Label>
            <Textarea
              id="whatsapp_message"
              value={form.whatsapp_message}
              onChange={(e) => update('whatsapp_message', e.target.value)}
              placeholder="Hola, me gustaría obtener más información..."
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Correo electrónico
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="info@casaurbana.cr"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Ubicación
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Dirección</Label>
            <Input
              id="address"
              value={form.address}
              onChange={(e) => update('address', e.target.value)}
              placeholder="Pérez Zeledón"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="city">Ciudad / Provincia</Label>
              <Input
                id="city"
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                placeholder="San José"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">País</Label>
              <Input
                id="country"
                value={form.country}
                onChange={(e) => update('country', e.target.value)}
                placeholder="Costa Rica"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Instagram className="h-5 w-5" />
            Redes Sociales
          </CardTitle>
          <CardDescription>
            URLs completas de tus perfiles
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="instagram_url" className="flex items-center gap-1.5">
              <Instagram className="h-3.5 w-3.5" />
              Instagram
            </Label>
            <Input
              id="instagram_url"
              value={form.instagram_url}
              onChange={(e) => update('instagram_url', e.target.value)}
              placeholder="https://instagram.com/casaurbana"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tiktok_url" className="flex items-center gap-1.5">
              <TikTokIcon className="h-3.5 w-3.5" />
              TikTok
            </Label>
            <Input
              id="tiktok_url"
              value={form.tiktok_url}
              onChange={(e) => update('tiktok_url', e.target.value)}
              placeholder="https://www.tiktok.com/@tiendacasaurbana"
            />
          </div>
        </CardContent>
      </Card>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {message && <p className="text-sm text-emerald-700">{message}</p>}

      <Button onClick={handleSave} disabled={isSaving} className="w-full">
        {isSaving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Guardando...
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Guardar configuración de contacto
          </>
        )}
      </Button>
    </>
  )
}
