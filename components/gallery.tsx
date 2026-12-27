'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { films, gallery, galleryCategories } from '@/lib/site'
import { cn } from '@/lib/utils'

type Category = (typeof galleryCategories)[number]

export function Gallery() {
  const [category, setCategory] = useState<Category>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)

  const filtered = useMemo(
    () => (category === 'All' ? gallery : gallery.filter((item) => item.category === category)),
    [category],
  )

  const activeItem = activeIndex === null ? null : (filtered[activeIndex] ?? null)

  const openLightbox = (index: number) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null
    setActiveIndex(index)
  }

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    lastFocusedRef.current?.focus()
  }, [])

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null) return current
        return (current + delta + filtered.length) % filtered.length
      })
    },
    [filtered.length],
  )

  useEffect(() => {
    const isOpen = activeIndex !== null
    if (isOpen && !wasOpenRef.current) {
      closeButtonRef.current?.focus()
    }
    wasOpenRef.current = isOpen
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [activeIndex, closeLightbox, step])

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow flex items-center justify-center gap-2.5 text-gold-dark">
            <span aria-hidden="true" className="h-px w-6 bg-red-deep" />
            Inside the Mehal
            <span aria-hidden="true" className="h-px w-6 bg-red-deep" />
          </p>
          <h2
            id="gallery-title"
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
          >
            A glimpse of <span className="gold-foil-deep italic">the magic</span>
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground">
            Silk on the ceiling, roses on the stage and biryani on the table — a look at what your
            night could feel like.
          </p>
        </div>

        <h3 className="mt-16 text-balance text-center font-serif text-2xl font-light text-gold-dark sm:text-3xl">
          Moving pictures
        </h3>
        <div className="mt-8 grid gap-x-5 gap-y-10 md:grid-cols-3">
          {films.map((film) => (
            <figure key={film.src} className="group">
              <div
                className="arch-sm gold-glow relative aspect-[4/5] overflow-hidden border-2 border-gold bg-gold-light bg-cover bg-center"
                style={{ backgroundImage: `url(${film.poster})` }}
              >
                <video
                  className="motion-media absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={film.poster}
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <source src={film.src} type="video/mp4" />
                </video>
              </div>
              <figcaption className="mt-4">
                <p className="font-serif text-2xl leading-tight text-ink">{film.title}</p>
                <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                  {film.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="sr-only">Photo gallery</h3>
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mt-16 flex flex-wrap justify-center gap-2"
        >
          {galleryCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item)
                setActiveIndex(null)
              }}
              className={cn(
                'px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                category === item
                  ? 'gold-surface border border-gold-dark border-b-2 border-b-red-deep text-ink'
                  : 'border border-gold/50 text-ink/75 hover:border-red-deep hover:text-red-deep',
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {filtered.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Open “${item.title}” in the gallery viewer`}
              className="group block w-full break-inside-avoid text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className={cn('relative block w-full overflow-hidden', item.aspect)}>
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </span>
              <span className="mt-3 flex flex-col gap-0.5">
                <span className="eyebrow text-red-deep">{item.category}</span>
                <span className="font-serif text-2xl leading-tight text-ink">
                  {item.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — gallery viewer`}
          className="fixed inset-0 z-[100] flex flex-col bg-gold-deep/95 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="eyebrow text-gold-light">{activeItem.category}</p>
            <div className="flex items-center gap-5">
              <p className="text-xs tracking-[0.2em] text-ivory/70" aria-live="polite">
                {activeIndex + 1} / {filtered.length}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="inline-flex size-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold-light hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 flex-col items-center justify-center gap-4 px-4 pb-6 sm:px-20"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-gold-deep/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>

            <figure className="flex h-full max-h-[74vh] w-full max-w-5xl flex-col items-center justify-center gap-4">
              <div className="relative h-full w-full">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="font-serif text-xl text-ivory sm:text-2xl">
                {activeItem.title}
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-gold-deep/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:right-6"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
