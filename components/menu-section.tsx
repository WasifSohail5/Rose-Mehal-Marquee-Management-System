'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { menu } from '@/lib/site'
import { cn } from '@/lib/utils'

function priceKey(category: string, name: string) {
  return `${category.trim().toLowerCase()}::${name.trim().toLowerCase()}`
}

export function MenuSection({ prices = {} }: { prices?: Record<string, string> }) {
  const [activeId, setActiveId] = useState(menu[0].id)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const activeCategory = menu.find((category) => category.id === activeId) ?? menu[0]

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % menu.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + menu.length) % menu.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = menu.length - 1
    if (nextIndex === null) return

    event.preventDefault()
    const next = menu[nextIndex]
    setActiveId(next.id)
    tabRefs.current[next.id]?.focus()
  }

  return (
    <section
      id="dawat"
      aria-labelledby="dawat-title"
      className="gold-metallic-soft relative overflow-hidden border-y-2 border-gold py-24 text-ink sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-md pb-14 pr-6 sm:pr-10 lg:max-w-none">
            <div className="arch relative aspect-[4/5] w-[88%] overflow-hidden border-2 border-gold-bright/90 shadow-xl shadow-gold-dark/20">
              <Image
                src="/media/images/dawat.jpg"
                alt="Pakistani dawat spread with chicken biryani, qorma, karahi and fresh naan"
                fill
                sizes="(min-width: 1024px) 38vw, 85vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[42%] max-w-[13rem] border-[6px] border-gold-light shadow-2xl shadow-gold-dark/25">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/media/images/mithai.jpg"
                  alt="Gajar ka halwa, kheer, gulab jamun and zarda on brass platters"
                  fill
                  sizes="(min-width: 1024px) 13rem, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <figure className="mx-auto mt-8 max-w-md border-l-2 border-red-deep pl-5 lg:max-w-none">
            <blockquote className="text-balance font-serif text-2xl font-normal italic text-red-deep sm:text-3xl">
              “Dawat woh jo yaad reh jaye.”
            </blockquote>
            <figcaption className="mt-2 text-sm text-ink/75">
              A feast remembered long after the last cup of chai.
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow text-red-deep">The Dawat</p>
          <h2
            id="dawat-title"
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
          >
            A feast fit for <span className="italic text-red-deep">a mehal</span>
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink/80">
            From chicken and beef qorma to mutton karahi, biryani and a mithai table led by gajar ka
            halwa and kheer — pick a menu or let us build one around your family’s favourites.
          </p>

          <div className="mt-10 bg-ivory p-6 text-ink shadow-2xl shadow-gold-dark/20 ring-2 ring-gold sm:p-8">
            <div
              role="tablist"
              aria-label="Dawat menu categories"
              className="flex flex-wrap gap-x-6 gap-y-3 border-b border-border pb-4"
            >
              {menu.map((category, index) => {
                const selected = category.id === activeId
                return (
                  <button
                    key={category.id}
                    ref={(element) => {
                      tabRefs.current[category.id] = element
                    }}
                    type="button"
                    role="tab"
                    id={`menu-tab-${category.id}`}
                    aria-selected={selected}
                    aria-controls={`menu-panel-${category.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(category.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      'relative pb-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4',
                      selected ? 'text-red-deep' : 'text-taupe hover:text-red-deep',
                    )}
                  >
                    {category.label}
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-red-deep"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <div
              role="tabpanel"
              id={`menu-panel-${activeCategory.id}`}
              aria-labelledby={`menu-tab-${activeCategory.id}`}
              tabIndex={0}
              className="pt-6 focus-visible:outline-none"
            >
              <p className="font-serif text-xl italic text-taupe">{activeCategory.blurb}</p>

              <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {activeCategory.items.map((item) => {
                  const price = prices[priceKey(activeCategory.label, item.name)]
                  return (
                    <li key={item.name}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-gold" />
                          <h3 className="font-serif text-[1.4rem] leading-tight text-ink">
                            {item.name}
                          </h3>
                        </div>
                        {price && (
                          <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-gold-dark">
                            Rs. {Number(price).toLocaleString('en-PK')} / head
                          </span>
                        )}
                      </div>
                      <p className="mt-1 pl-[1.125rem] text-sm leading-relaxed text-taupe">
                        {item.note}
                      </p>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-sm leading-relaxed text-taupe">
                  Every menu is tailored to your event and guest count — tell us your favourites
                  when you reserve.
                </p>
                <Link
                  href="/account"
                  className="inline-flex shrink-0 items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-red-deep underline-offset-4 transition-colors hover:text-gold-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4"
                >
                  Reserve a date
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
