import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type DecorationTheme = {
  id: number
  name: string
  description: string | null
  price: string | null
  imageUrl: string | null
}

export function DecorationsSection({ themes }: { themes: DecorationTheme[] }) {
  if (themes.length === 0) return null

  return (
    <section id="decorations" className="border-b-2 border-gold/70 bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <p className="eyebrow text-red-deep">The Setting</p>
        <h2 className="mt-4 font-serif text-4xl font-light text-ink sm:text-5xl">
          Decoration themes, <span className="italic text-red-deep">made for the moment</span>
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <article key={theme.id} className="border border-gold/60 bg-card shadow-sm">
              {theme.imageUrl && (
                <div className="relative aspect-[4/3] overflow-hidden border-b border-gold/40">
                  <Image
                    src={theme.imageUrl}
                    alt={theme.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="font-serif text-2xl text-ink">{theme.name}</h3>
                {theme.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {theme.description}
                  </p>
                )}
                <div className="mt-5 flex items-end justify-between gap-4">
                  <p className="text-sm font-semibold text-red-deep">
                    {theme.price
                      ? `Rs. ${Number(theme.price).toLocaleString('en-PK')}`
                      : 'Price on request'}
                  </p>
                  <Link
                    href="/account"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark"
                  >
                    Enquire <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
