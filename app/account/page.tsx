import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { bookingRequests } from '@/lib/db/schema'
import { getServerSession } from '@/lib/session'
import { BrandWordmark } from '@/components/ornaments'
import { BookingForm } from '@/components/account/booking-form'
import { SignOutButton } from '@/components/account/sign-out-button'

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

  const requests = await db
    .select()
    .from(bookingRequests)
    .where(eq(bookingRequests.userId, session.user.id))
    .orderBy(desc(bookingRequests.createdAt))

  const firstName = session.user.name?.trim().split(/\s+/)[0] || 'Guest'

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
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="pb-24 pt-12 sm:pt-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="eyebrow text-gold-dark">Member Lounge</p>
          <h1 className="mt-3 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl">
            Assalam-o-Alaikum, <span className="gold-foil-deep italic">{firstName}</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
            Send us a date request for your celebration — we will confirm availability, share the
            exact venue pin and plan the menu with you. Signed in as{' '}
            <span className="text-ink">{session.user.email}</span>.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <section aria-labelledby="request-title" className="lg:col-span-7">
              <div className="border border-border bg-card p-6 shadow-sm sm:p-8">
                <p className="eyebrow text-gold-dark">New request</p>
                <h2
                  id="request-title"
                  className="mt-3 font-serif text-3xl font-light leading-tight text-ink"
                >
                  Reserve your date
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Share a few details and our team will get back to you to confirm the hall, the
                  menu and the stage.
                </p>
                <BookingForm />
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
                <div className="mt-6 border border-dashed border-border bg-card/60 p-6 text-sm leading-relaxed text-muted-foreground">
                  No requests yet. Your first celebration starts with the form beside you.
                </div>
              ) : (
                <ul className="mt-6 flex flex-col gap-4">
                  {requests.map((request) => (
                    <li key={request.id} className="border border-border bg-card p-5">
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
                          Request received
                        </span>
                      </div>
                      {request.notes && (
                        <p className="mt-3 border-l border-gold/50 pl-3 text-sm leading-relaxed text-muted-foreground">
                          {request.notes}
                        </p>
                      )}
                    </li>
                  ))}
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
