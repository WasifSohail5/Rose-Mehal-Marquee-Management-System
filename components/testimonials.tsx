'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle, Star } from 'lucide-react'
import { site, testimonials } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  const step = (delta: number) =>
    setIndex((current) => (current + delta + testimonials.length) % testimonials.length)

  if (testimonials.length === 0) {
    return (
      <section
        id="guestbook"
        aria-labelledby="guestbook-title"
        className="bg-background py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold-dark">Guest Book</p>
            <h2
              id="guestbook-title"
              className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl"
            >
              Kind words from our <span className="gold-foil-deep italic">mehmaan</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              Every family leaves a little of their story with us. Reviews from our guests will
              appear here as they come in.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="gold-metallic gold-shimmer relative flex h-full flex-col items-start justify-center gap-6 border border-gold-dark/35 border-l-4 border-l-red-deep p-8 text-ink shadow-2xl shadow-gold/35 sm:p-12">
              <p className="font-serif text-2xl font-light leading-snug text-ink sm:text-3xl">
                Celebrated with us recently? We&apos;d love to hear from you.
              </p>
              <a
                href={site.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-red-deep bg-red-deep px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-red"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Share your review on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="guestbook"
      aria-labelledby="guestbook-title"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-4">
          <p className="eyebrow text-gold-dark">Guest Book</p>
          <h2
            id="guestbook-title"
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl"
          >
            Kind words from our <span className="gold-foil-deep italic">mehmaan</span>
          </h2>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            Every family leaves a little of their story with us. Here are a few notes from the
            nights we were trusted with.
          </p>

          <div
            role="group"
            aria-label="Choose a review"
            className="mt-10 hidden flex-col lg:flex"
          >
            {testimonials.map((testimonial, itemIndex) => {
              const selected = itemIndex === index
              return (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-pressed={selected}
                  className={cn(
                    'group flex items-center justify-between gap-4 border-b border-border py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
                    selected ? 'text-red-deep' : 'text-muted-foreground hover:text-red-deep',
                  )}
                >
                  <span>
                    <span
                      className={cn(
                        'block font-serif text-xl leading-tight',
                        selected && 'italic',
                      )}
                    >
                      {testimonial.name}
                    </span>
                    <span className="mt-0.5 block text-[0.62rem] font-semibold uppercase tracking-[0.22em]">
                      {testimonial.event}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px transition-all duration-300',
                      selected ? 'w-12 bg-gold' : 'w-7 bg-border group-hover:bg-gold',
                    )}
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="gold-metallic gold-shimmer relative h-full border border-gold-dark/35 border-l-4 border-l-red-deep p-8 text-ink shadow-2xl shadow-gold/35 sm:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-0 select-none font-serif text-[9rem] leading-none text-red-deep/20"
            >
              {'\u201D'}
            </span>

            <div className="flex items-center gap-1.5" role="img" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  className="size-4 fill-red-deep text-red-deep"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote aria-live="polite" className="relative mt-8">
              <p
                key={index}
                className="text-balance font-serif text-2xl font-normal leading-snug text-ink sm:text-3xl lg:text-[2.1rem] lg:leading-[1.3]"
              >
                “{active.quote}”
              </p>
            </blockquote>

            <div className="relative mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-red-deep/20 pt-6">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full border border-red-deep/55 bg-ivory/60 font-serif text-lg text-red-deep"
                >
                  {active.initials}
                </span>
                <div>
                  <p className="font-serif text-xl leading-tight text-ink">{active.name}</p>
                  <p className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-red-deep">
                    {active.event}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous review"
                  className="inline-flex size-11 items-center justify-center border border-ink/35 bg-ivory/40 text-ink transition-colors hover:border-red-deep hover:bg-red-deep hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-deep"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next review"
                  className="inline-flex size-11 items-center justify-center border border-ink/35 bg-ivory/40 text-ink transition-colors hover:border-red-deep hover:bg-red-deep hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-deep"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              role="group"
              aria-label="Choose a review"
              className="relative mt-6 flex items-center gap-2 lg:hidden"
            >
              {testimonials.map((testimonial, itemIndex) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-label={`Show review from ${testimonial.name}`}
                  aria-pressed={itemIndex === index}
                  className={cn(
                    'h-1.5 transition-all duration-300',
                    itemIndex === index ? 'w-7 bg-red-deep' : 'w-3 bg-ink/25 hover:bg-ink/50',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
