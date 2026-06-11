export function sanitizeSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function generateSlug(name: string): string {
  return sanitizeSlug(name)
}

export function parseSlugParam(slug: string): string {
  try {
    return decodeURIComponent(slug.replace(/\+/g, ' '))
  } catch {
    return slug
  }
}

export function getProductPath(slug: string): string {
  return `/producto/${encodeURIComponent(slug)}`
}
