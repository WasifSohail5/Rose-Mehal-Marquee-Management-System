import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BrandWordmark } from '@/components/ornaments'
import { site } from '@/lib/site'

type AuthShellProps = {
  children: React.ReactNode
  image?: string
  imageAlt?: string
  quote?: string
}

export function AuthShell({
  children,
  image = '/media/images/stage-rose.jpg',
  imageAlt = 'A rose-draped wedding stage with chandeliers',
  quote = 'Every love story deserves a palace.',
}: AuthShellProps) {
  return (
    <div className="flex min-h-svh bg-background">
      <aside className="hidden w-[44%] flex-col overflow-hidden border-r-2 border-gold lg:flex">
        <div className="relative flex-1">
          <Image src={image} alt={imageAlt} fill sizes="44vw" className="object-cover" />
        </div>
        <div className="gold-metallic-soft flex flex-col gap-8 border-t-2 border-red-deep p-12 text-ink">
          <BrandWordmark tone="gold" />
          <figure className="max-w-sm">
            <span aria-hidden="true" className="block font-serif text-6xl leading-none text-red-deep">
              {'\u201C'}
            </span>
            <blockquote className="mt-2 text-balance font-serif text-4xl font-light italic leading-tight text-ink">
              {quote}
            </blockquote>
            <figcaption className="mt-5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-red-deep">
              Rose Mehal Marquee · {site.locality}
            </figcaption>
          </figure>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-6 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-gold-dark focus-visible:text-gold-dark"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <BrandWordmark tone="dark" className="hidden sm:inline-flex lg:hidden" />
        </div>
        <main className="flex flex-1 items-center justify-center px-6 pb-16 sm:px-10">
          {children}
        </main>
      </div>
    </div>
  )
}
