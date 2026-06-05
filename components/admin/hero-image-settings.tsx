'use client'

import { useState } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Upload, Save } from 'lucide-react'

interface HeroImageSettingsProps {
  initialHeroImageUrl: string
}

export function HeroImageSettings({ initialHeroImageUrl }: HeroImageSettingsProps) {
  const [heroImageUrl, setHeroImageUrl] = useState(initialHeroImageUrl)
  const [isUploading, setIsUploading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setError('')
    setMessage('')

    try {
      const supabase = createClient()
      const fileExt = file.name.split('.').pop()
      const filePath = `hero/${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('product-images').getPublicUrl(filePath)
      setHeroImageUrl(data.publicUrl)
      setMessage('Imagen subida. Ahora guarda los cambios.')
    } catch {
      setError('No se pudo subir la imagen del hero.')
    } finally {
      setIsUploading(false)
      event.target.value = ''
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setError('')
    setMessage('')

    try {
      const supabase = createClient()
      const { error: saveError } = await supabase
        .from('site_settings')
        .upsert({ id: 'main', hero_image_url: heroImageUrl || null })

      if (saveError) throw saveError
      setMessage('Imagen destacada del hero guardada correctamente.')
    } catch {
      setError('No se pudo guardar la configuración del hero.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Imagen destacada del hero</CardTitle>
        <CardDescription>
          Configura la imagen principal que se muestra en el hero del inicio.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hero-image-url">URL de imagen</Label>
          <Input
            id="hero-image-url"
            value={heroImageUrl}
            onChange={(e) => setHeroImageUrl(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div>
          <Label htmlFor="hero-image-upload" className="cursor-pointer">
            <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border py-6 transition-colors hover:border-accent">
              {isUploading ? (
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              ) : (
                <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <Upload className="h-4 w-4" />
                  Subir imagen para hero
                </span>
              )}
            </div>
            <Input
              id="hero-image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
              disabled={isUploading}
            />
          </Label>
        </div>

        {heroImageUrl && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-border bg-muted">
            <Image src={heroImageUrl} alt="Vista previa del hero" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 900px" />
          </div>
        )}

        {error && <p className="text-sm text-destructive">{error}</p>}
        {message && <p className="text-sm text-emerald-700">{message}</p>}

        <Button type="button" onClick={handleSave} disabled={isSaving || isUploading}>
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Guardar imagen destacada
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
