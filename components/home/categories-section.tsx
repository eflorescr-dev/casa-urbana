import Link from 'next/link'
import { getCategories } from '@/lib/get-categories'
import { getCategoryIcon } from '@/lib/category-icons'

export async function CategoriesSection() {
  const allCategories = await getCategories()

  if (allCategories.length === 0) {
    return null
  }

  return (
    <section className="bg-card py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Explora por Categoría
          </h2>
          <p className="mt-2 text-muted-foreground">
            Explora lo que tenemos disponible
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allCategories.map((category) => (
            <Link
              key={category.id}
              href={`/catalogo?categoria=${category.slug}`}
              className="group relative flex items-center gap-3 rounded-lg border border-border bg-background p-4 transition-all hover:border-accent hover:shadow-md sm:gap-4 sm:p-6"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                {getCategoryIcon(category.slug)}
              </div>
              <div>
                <h3 className="font-medium text-foreground">{category.name}</h3>
                {category.description && (
                  <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
