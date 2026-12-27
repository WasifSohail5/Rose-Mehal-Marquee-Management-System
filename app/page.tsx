import { db } from '@/lib/db'
import { asc, eq } from 'drizzle-orm'
import { decorationThemes, foodItems } from '@/lib/db/schema'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Story } from '@/components/story'
import { Events } from '@/components/events'
import { Gallery } from '@/components/gallery'
import { MenuSection } from '@/components/menu-section'
import { Testimonials } from '@/components/testimonials'
import { Location } from '@/components/location'
import { CtaBand } from '@/components/cta-band'
import { SiteFooter } from '@/components/site-footer'
import { DecorationsSection } from '@/components/decorations-section'

function priceKey(category: string, name: string) {
  return `${category.trim().toLowerCase()}::${name.trim().toLowerCase()}`
}

export default async function HomePage() {
  // Real per-head prices come from the admin dashboard (lib/db schema: foodItems) —
  // nothing is hard-coded here. A dish shows no price until the admin sets one.
  let menuPrices: Record<string, string> = {}
  try {
    const rows = await db
      .select({
        category: foodItems.category,
        name: foodItems.name,
        pricePerHead: foodItems.pricePerHead,
      })
      .from(foodItems)
    menuPrices = Object.fromEntries(
      rows
        .filter((row) => row.pricePerHead)
        .map((row) => [priceKey(row.category, row.name), row.pricePerHead as string]),
    )
  } catch (error) {
    console.error('[menu] Unable to load live pricing', error)
  }

  let themes: {
    id: number
    name: string
    description: string | null
    price: string | null
    imageUrl: string | null
  }[] = []
  try {
    themes = await db
      .select({
        id: decorationThemes.id,
        name: decorationThemes.name,
        description: decorationThemes.description,
        price: decorationThemes.price,
        imageUrl: decorationThemes.imageUrl,
      })
      .from(decorationThemes)
      .where(eq(decorationThemes.isAvailable, true))
      .orderBy(asc(decorationThemes.name))
  } catch (error) {
    console.error('[decorations] Unable to load live themes', error)
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-gold focus:px-4 focus:py-2 focus:text-[0.7rem] focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-gold-deep"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Story />
        <Events />
        <Gallery />
        <MenuSection prices={menuPrices} />
        <DecorationsSection themes={themes} />
        <Testimonials />
        <Location />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
