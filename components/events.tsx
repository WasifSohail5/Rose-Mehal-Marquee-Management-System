import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { events } from '@/lib/site'
import { btnRed } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function Events() {
  return (
    <section
      id="events"
      aria-labelledby="events-title"
      className="gold-metallic-soft relative overflow-hidden border-y-2 border-gold py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-red-deep">Celebrations</p>
          <span aria-hidden="true" className="mx-auto mt-3 block h-0.5 w-12 bg-red-deep" />
          <h2
            id="events-title"
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
          >
            Every mehfil, <span className="italic text-red-deep">under one roof</span>
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-ink/80">
            From the first dholki to the last walima dinner, each celebration gets its own stage,
            its own colours and a dawat planned around your family.
          </p>
        </div>

        <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {events.map((event) => (
            <article key={event.slug} className={cn('group', event.span)}>
              <div className="arch relative aspect-[4/3] w-full overflow-hidden border-2 border-gold-bright/90 bg-gold-light shadow-xl shadow-gold-dark/20 lg:aspect-auto lg:h-[21rem]">
                <Image
                  src={event.image}
                  alt={event.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                  className={cn(
                    'object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]',
                    event.focus,
                  )}
                />
              </div>
              <div className="pt-5">
                <p className="eyebrow text-red-deep">{event.kicker}</p>
                <h3 className="mt-2 text-balance font-serif text-3xl leading-tight text-ink sm:text-4xl">
                  {event.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/80">
                  {event.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-red-deep/25 pt-8 text-center sm:flex-row sm:text-left">
          <p className="max-w-2xl text-sm leading-relaxed text-ink/80">
            Also hosting engagements, dholki nights, milad, corporate dinners and private family
            gatherings.
          </p>
          <Link
            href="/account"
            className={cn(btnRed, 'shrink-0 focus-visible:ring-offset-gold-light')}
          >
            Reserve a date
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
