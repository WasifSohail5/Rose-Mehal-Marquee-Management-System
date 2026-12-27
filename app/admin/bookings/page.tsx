import type { Metadata } from 'next'
import { desc, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import {
  bookingFoodSelections,
  bookingRequests,
  decorationThemes,
  foodItems,
} from '@/lib/db/schema'
import { updateBookingStatus, setEstimatedTotal } from './actions'

export const metadata: Metadata = {
  title: 'Bookings — Admin',
  robots: { index: false, follow: false },
}

const statusOptions = ['pending', 'confirmed', 'completed', 'cancelled'] as const

export default async function AdminBookingsPage() {
  const bookings = await db.select().from(bookingRequests).orderBy(desc(bookingRequests.createdAt))

  const bookingIds = bookings.map((b) => b.id)
  const themeIds = [
    ...new Set(bookings.map((b) => b.decorationThemeId).filter((id): id is number => id !== null)),
  ]

  const [foodSelections, themes] = await Promise.all([
    bookingIds.length > 0
      ? db
          .select({
            bookingId: bookingFoodSelections.bookingId,
            name: foodItems.name,
            pricePerHead: foodItems.pricePerHead,
          })
          .from(bookingFoodSelections)
          .innerJoin(foodItems, eq(bookingFoodSelections.foodItemId, foodItems.id))
          .where(inArray(bookingFoodSelections.bookingId, bookingIds))
      : Promise.resolve([]),
    themeIds.length > 0
      ? db
          .select({ id: decorationThemes.id, name: decorationThemes.name, price: decorationThemes.price })
          .from(decorationThemes)
          .where(inArray(decorationThemes.id, themeIds))
      : Promise.resolve([]),
  ])

  const foodByBooking = new Map<number, { name: string; pricePerHead: string | null }[]>()
  for (const row of foodSelections) {
    const list = foodByBooking.get(row.bookingId) ?? []
    list.push({ name: row.name, pricePerHead: row.pricePerHead })
    foodByBooking.set(row.bookingId, list)
  }
  const themeById = new Map(themes.map((t) => [t.id, t]))

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-ink">Booking requests</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Confirm or cancel a date here. The requested date is locked at the database level once a
        booking is not cancelled — two confirmed bookings can never share the same date.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        {bookings.length === 0 ? (
          <p className="border border-dashed border-border p-6 text-sm text-muted-foreground">
            No booking requests yet.
          </p>
        ) : (
          bookings.map((booking) => {
            const foods = foodByBooking.get(booking.id) ?? []
            const theme =
              booking.decorationThemeId !== null ? themeById.get(booking.decorationThemeId) : null
            return (
              <div key={booking.id} className="border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl leading-tight text-ink">
                      {booking.eventType}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {booking.eventDate} · {booking.guests} guests · {booking.phone}
                    </p>
                    {(theme || foods.length > 0 || booking.estimatedTotal) && (
                      <div className="mt-2.5 flex flex-col gap-1 text-xs text-muted-foreground">
                        {theme && (
                          <p>
                            <span className="font-semibold text-ink">Decoration theme:</span>{' '}
                            {theme.name}
                            {theme.price ? ` (Rs. ${Number(theme.price).toLocaleString('en-PK')})` : ''}
                          </p>
                        )}
                        {foods.length > 0 && (
                          <p>
                            <span className="font-semibold text-ink">Selected dishes:</span>{' '}
                            {foods
                              .map((f) =>
                                f.pricePerHead
                                  ? `${f.name} (Rs. ${Number(f.pricePerHead).toLocaleString('en-PK')}/head)`
                                  : f.name,
                              )
                              .join(', ')}
                          </p>
                        )}
                        {booking.estimatedTotal && (
                          <p>
                            <span className="font-semibold text-ink">Calculated total:</span>{' '}
                            <span className="font-semibold text-red-deep">
                              Rs. {Number(booking.estimatedTotal).toLocaleString('en-PK')}
                            </span>
                          </p>
                        )}
                      </div>
                    )}
                    {booking.notes && (
                      <p className="mt-2 max-w-xl border-l border-gold/50 pl-3 text-sm text-muted-foreground">
                        {booking.notes}
                      </p>
                    )}
                  </div>

                  <form action={updateBookingStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={booking.id} />
                    <select
                      name="status"
                      defaultValue={booking.status}
                      className="h-10 border border-border bg-background px-3 text-sm capitalize"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="h-10 border border-gold/60 bg-gold-wash px-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark hover:bg-gold/25"
                    >
                      Update
                    </button>
                  </form>
                </div>

                <form
                  action={setEstimatedTotal}
                  className="mt-4 flex flex-wrap items-end gap-3 border-t border-border pt-4"
                >
                  <input type="hidden" name="id" value={booking.id} />
                  <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                    Estimated total (PKR)
                    <input
                      type="number"
                      name="estimatedTotal"
                      step="0.01"
                      min="0"
                      defaultValue={booking.estimatedTotal ?? ''}
                      placeholder="e.g. 850000"
                      className="h-9 w-44 border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                    Advance %
                    <input
                      type="number"
                      name="advancePercent"
                      min="1"
                      max="100"
                      defaultValue={booking.advancePercent ?? ''}
                      placeholder="e.g. 30"
                      className="h-9 w-28 border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <button
                    type="submit"
                    className="h-9 border border-border px-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground hover:border-gold hover:text-gold-dark"
                  >
                    Save estimate
                  </button>
                  <span className="text-xs text-muted-foreground">
                    Shown to the customer once set. Payment collection is not wired up yet (advance
                    is tracked here; collect it by bank transfer / in person for now).
                  </span>
                </form>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
