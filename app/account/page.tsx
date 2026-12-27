import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { asc, desc, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import {
  bookingFoodSelections,
  bookingRequests,
  decorationThemes,
  foodItems,
} from '@/lib/db/schema'
import { getServerSession } from '@/lib/session'
import { BrandWordmark } from '@/components/ornaments'
import { BookingForm } from '@/components/account/booking-form'
import { SignOutButton } from '@/components/account/sign-out-button'
import { CancelBookingButton } from '@/components/account/cancel-booking-button'
import { ChangePasswordForm } from '@/components/account/change-password-form'
import { NotificationBell } from '@/components/account/notification-bell'
import { CalendarDays, CheckCircle2, Clock3 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Plan your celebration at Rose Mehal Marquee — request dates and track your plans.',
  robots: { index: false, follow: false },
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatEventDate(value: string) {
  const parsed = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? value : dateFormatter.format(parsed)
}

export default async function AccountPage() {
  const session = await getServerSession()
  if (!session?.user) redirect('/sign-in?next=/account')

  const [requests, availableFood, availableThemes] = await Promise.all([
    db
      .select()
      .from(bookingRequests)
      .where(eq(bookingRequests.userId, session.user.id))
      .orderBy(desc(bookingRequests.createdAt)),
    db
      .select({
        id: foodItems.id,
        category: foodItems.category,
        name: foodItems.name,
        description: foodItems.description,
        pricePerHead: foodItems.pricePerHead,
      })
      .from(foodItems)
      .where(eq(foodItems.isAvailable, true))
      .orderBy(asc(foodItems.category), asc(foodItems.name)),
    db
      .select({
        id: decorationThemes.id,
        name: decorationThemes.name,
        description: decorationThemes.description,
        price: decorationThemes.price,
        imageUrl: decorationThemes.imageUrl,
      })
      .from(decorationThemes)
      .where(eq(decorationThemes.isAvailable, true))
      .orderBy(asc(decorationThemes.name)),
  ])

  const bookingIds = requests.map((r) => r.id)
  const themeIds = [...new Set(requests.map((r) => r.decorationThemeId).filter((id): id is number => id !== null))]

  const [selectionRows, themeRows] = await Promise.all([
    bookingIds.length > 0
      ? db
          .select({
            bookingId: bookingFoodSelections.bookingId,
            foodName: foodItems.name,
          })
          .from(bookingFoodSelections)
          .innerJoin(foodItems, eq(bookingFoodSelections.foodItemId, foodItems.id))
          .where(inArray(bookingFoodSelections.bookingId, bookingIds))
      : Promise.resolve([]),
    themeIds.length > 0
      ? db
          .select({ id: decorationThemes.id, name: decorationThemes.name })
          .from(decorationThemes)
          .where(inArray(decorationThemes.id, themeIds))
      : Promise.resolve([]),
  ])

  const foodByBooking = new Map<number, string[]>()
  for (const row of selectionRows) {
    const list = foodByBooking.get(row.bookingId) ?? []
    list.push(row.foodName)
    foodByBooking.set(row.bookingId, list)
  }
  const themeNameById = new Map(themeRows.map((t) => [t.id, t.name]))

  const firstName = session.user.name?.trim().split(/\s+/)[0] || 'Guest'
  const confirmedCount = requests.filter((request) =>
    ['confirmed', 'completed'].includes(request.status),
  ).length
  const pendingCount = requests.filter((request) => request.status === 'pending').length

  return (
    <div className="min-h-svh bg-background">
      <header className="gold-metallic-header gold-shimmer border-b-2 border-red-deep/75">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-10">
          <BrandWordmark tone="gold" />
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/"
              className="hidden text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:text-red-deep focus-visible:text-red-deep sm:inline"
            >
              Back to the Mehal
            </Link>
            <NotificationBell />
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="bg-[#f7f3ea] pb-24 pt-10 sm:pt-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-gold/30 pb-7">
            <div>
              <p className="eyebrow text-gold-dark">Member Lounge</p>
              <h1 className="mt-2 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl">
                Assalam-o-Alaikum, <span className="gold-foil-deep italic">{firstName}</span>.
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">{session.user.email}</p>
            </div>
            <Link
              href="/"
              className="inline-flex h-10 items-center border border-red-deep/40 px-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-red-deep transition-colors hover:bg-red-deep hover:text-white"
            >
              View website
            </Link>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="border border-gold/30 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-serif text-3xl text-ink">{requests.length}</p>
                  <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Total requests
                  </p>
                </div>
                <CalendarDays className="size-5 text-gold-dark" />
              </div>
            </div>
            <div className="border border-gold/30 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-serif text-3xl text-ink">{pendingCount}</p>
                  <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Pending
                  </p>
                </div>
                <Clock3 className="size-5 text-gold-dark" />
              </div>
            </div>
            <div className="border border-gold/30 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-serif text-3xl text-ink">{confirmedCount}</p>
                  <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Confirmed
                  </p>
                </div>
                <CheckCircle2 className="size-5 text-red-deep" />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-8">
            <section aria-labelledby="request-title" className="lg:col-span-7">
              <div className="border border-gold/30 bg-white p-6 shadow-[0_10px_30px_-20px_rgba(42,23,19,0.35)] sm:p-8">
                <p className="eyebrow text-gold-dark">New request</p>
                <h2
                  id="request-title"
                  className="mt-3 font-serif text-3xl font-light leading-tight text-ink"
                >
                  Reserve your date
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Share a few details, choose your decoration theme and dawat dishes, and our team
                  will get back to you to confirm.
                </p>
                <BookingForm foodItems={availableFood} decorationThemes={availableThemes} />
              </div>
              <div className="mt-8 border border-gold/30 bg-white p-6 shadow-[0_10px_30px_-20px_rgba(42,23,19,0.35)] sm:p-8">
                <p className="eyebrow text-gold-dark">Account security</p>
                <h2 className="mt-3 font-serif text-3xl font-light text-ink">Change password</h2>
                <ChangePasswordForm />
              </div>
            </section>

            <section aria-labelledby="requests-title" className="lg:col-span-5">
              <p className="eyebrow text-gold-dark">Your plans</p>
              <h2
                id="requests-title"
                className="mt-3 font-serif text-3xl font-light leading-tight text-ink"
              >
                Date requests
              </h2>

              {requests.length === 0 ? (
                <div className="mt-6 border border-dashed border-gold/40 bg-white p-6 text-sm leading-relaxed text-muted-foreground">
                  No requests yet. Your first celebration starts with the form beside you.
                </div>
              ) : (
                <ul className="mt-6 flex flex-col gap-4">
                  {requests.map((request) => {
                    const foods = foodByBooking.get(request.id) ?? []
                    const themeName =
                      request.decorationThemeId !== null
                        ? themeNameById.get(request.decorationThemeId)
                        : null
                    return (
                      <li key={request.id} className="border border-gold/30 bg-white p-5 shadow-[0_8px_24px_-18px_rgba(42,23,19,0.4)]">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-serif text-2xl leading-tight text-ink">
                              {request.eventType}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                              {formatEventDate(request.eventDate)} ·{' '}
                              {request.guests.toLocaleString('en-GB')} guests
                            </p>
                          </div>
                          <span className="shrink-0 border border-red-deep/35 bg-red-deep/5 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-red-deep">
                            {request.status}
                          </span>
                        </div>

                        {(themeName || foods.length > 0 || request.estimatedTotal) && (
                          <dl className="mt-3 flex flex-col gap-1 border-t border-border/70 pt-3 text-xs">
                            {themeName && (
                              <div className="flex justify-between gap-2">
                                <dt className="text-muted-foreground">Décor</dt>
                                <dd className="font-medium text-ink">{themeName}</dd>
                              </div>
                            )}
                            {foods.length > 0 && (
                              <div className="flex justify-between gap-2">
                                <dt className="shrink-0 text-muted-foreground">Menu</dt>
                                <dd className="text-right font-medium text-ink">
                                  {foods.join(', ')}
                                </dd>
                              </div>
                            )}
                            {request.estimatedTotal && (
                              <div className="flex justify-between gap-2">
                                <dt className="text-muted-foreground">Estimated total</dt>
                                <dd className="font-semibold text-red-deep">
                                  Rs. {Number(request.estimatedTotal).toLocaleString('en-PK')}
                                </dd>
                              </div>
                            )}
                          </dl>
                        )}

                        {request.notes && (
                          <p className="mt-3 border-l border-gold/50 pl-3 text-sm leading-relaxed text-muted-foreground">
                            {request.notes}
                          </p>
                        )}
                        {['pending', 'confirmed'].includes(request.status) && (
                          <CancelBookingButton bookingId={request.id} />
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}

              <div className="mt-8 border border-gold/45 bg-gold-wash/60 p-5">
                <h3 className="font-serif text-xl leading-snug text-ink">
                  What happens next
                </h3>
                <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-gold">
                  <li>Our team checks availability for your date and event.</li>
                  <li>We call you on the number you shared to confirm the details and menu.</li>
                  <li>
                    The exact venue pin and a visit time are sent once your booking is confirmed.
                  </li>
                </ol>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
