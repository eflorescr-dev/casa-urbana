'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Save, Type } from 'lucide-react'

interface HeroTextSettingsProps {
  initialTitleLine1: string
  initialTitleAccent: string
  initialDescription: string
}

export function HeroTextSettings({
  initialTitleLine1,
  initialTitleAccent,
  initialDescription,
}: HeroTextSettingsProps) {
  const [form, setForm] = useState({
    hero_title_line1: initialTitleLine1,
    hero_title_accent: initialTitleAccent,
    hero_description: initialDescription,
  })
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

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
      setMessage('Texto del hero guardado correctamente.')
    } catch {
      setError('No se pudo guardar el texto del hero.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Type className="h-5 w-5" />
          Texto del hero
        </CardTitle>
        <CardDescription>
          Título y descripción que se muestran en la sección principal del inicio.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hero-title-line1">Título (primera línea)</Label>
          <Input
            id="hero-title-line1"
            value={form.hero_title_line1}
            onChange={(e) => setForm((prev) => ({ ...prev, hero_title_line1: e.target.value }))}
            placeholder="Tu espacio,"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="hero-title-accent">Título destacado (segunda línea)</Label>
          <Input
            id="hero-title-accent"
            value={form.hero_title_accent}
            onChange={(e) => setForm((prev) => ({ ...prev, hero_title_accent: e.target.value }))}
            placeholder="tu estilo"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="hero-description">Descripción</Label>
          <Textarea
            id="hero-description"
            value={form.hero_description}
            onChange={(e) => setForm((prev) => ({ ...prev, hero_description: e.target.value }))}
            placeholder="Descubre nuestra colección..."
            rows={4}
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {message && <p className="text-sm text-emerald-700">{message}</p>}

        <Button type="button" onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Guardar texto
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
