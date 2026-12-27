import type { Metadata } from 'next'
import { asc, count, desc, eq, gte, lte, sql, sum } from 'drizzle-orm'
import { db } from '@/lib/db'
import {
  bookingFoodSelections,
  bookingRequests,
  decorationThemes,
  foodItems,
} from '@/lib/db/schema'

export const metadata: Metadata = {
  title: 'Reports — Admin',
  robots: { index: false, follow: false },
}

type ReportRow = { label: string; value: number }

export default async function AdminReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; type?: string }>
}) {
  const params = await searchParams
  const today = new Date().toISOString().slice(0, 10)
  const monthAgo = new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10)
  const from = params.from || monthAgo
  const to = params.to || today
  const type = ['bookings', 'revenue', 'services'].includes(params.type ?? '')
    ? (params.type as 'bookings' | 'revenue' | 'services')
    : 'bookings'

  let rows: ReportRow[] = []

  if (type === 'bookings') {
    const grouped = await db
      .select({ status: bookingRequests.status, value: count() })
      .from(bookingRequests)
      .where(sql`${bookingRequests.eventDate} >= ${from} and ${bookingRequests.eventDate} <= ${to}`)
      .groupBy(bookingRequests.status)
      .orderBy(asc(bookingRequests.status))
    rows = grouped.map((row) => ({ label: row.status, value: Number(row.value) }))
  } else if (type === 'revenue') {
    const [result] = await db
      .select({ value: sum(bookingRequests.estimatedTotal) })
      .from(bookingRequests)
      .where(sql`${bookingRequests.eventDate} >= ${from} and ${bookingRequests.eventDate} <= ${to}`)
    rows = [{ label: 'Estimated revenue', value: Number(result?.value ?? 0) }]
  } else {
    const [foodRows, themeRows] = await Promise.all([
      db
        .select({ label: foodItems.name, value: count() })
        .from(bookingFoodSelections)
        .innerJoin(bookingRequests, eq(bookingFoodSelections.bookingId, bookingRequests.id))
        .innerJoin(foodItems, eq(bookingFoodSelections.foodItemId, foodItems.id))
        .where(sql`${bookingRequests.eventDate} >= ${from} and ${bookingRequests.eventDate} <= ${to}`)
        .groupBy(foodItems.name)
        .orderBy(desc(count())),
      db
        .select({ label: decorationThemes.name, value: count() })
        .from(bookingRequests)
        .innerJoin(decorationThemes, eq(bookingRequests.decorationThemeId, decorationThemes.id))
        .where(sql`${bookingRequests.eventDate} >= ${from} and ${bookingRequests.eventDate} <= ${to}`)
        .groupBy(decorationThemes.name)
        .orderBy(desc(count())),
    ])
    rows = [
      ...foodRows.map((row) => ({ label: `Food: ${row.label}`, value: Number(row.value) })),
      ...themeRows.map((row) => ({ label: `Theme: ${row.label}`, value: Number(row.value) })),
    ]
  }

  const max = Math.max(...rows.map((row) => row.value), 1)

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-ink">Reports</h1>
      <form className="mt-6 grid gap-3 border border-border bg-card p-4 sm:grid-cols-4" role="search">
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          From
          <input type="date" name="from" defaultValue={from} className="h-10 border border-border bg-background px-3 text-sm" />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          To
          <input type="date" name="to" defaultValue={to} className="h-10 border border-border bg-background px-3 text-sm" />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Report
          <select name="type" defaultValue={type} className="h-10 border border-border bg-background px-3 text-sm">
            <option value="bookings">Bookings</option>
            <option value="revenue">Revenue</option>
            <option value="services">Service usage</option>
          </select>
        </label>
        <button type="submit" className="h-10 self-end border border-gold/60 bg-gold-wash px-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
          Generate
        </button>
      </form>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Chart</p>
          <div className="mt-5 flex h-64 items-end gap-3 border-b border-border pb-2">
            {rows.map((row) => (
              <div key={row.label} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
                <span className="text-xs font-semibold text-red-deep">
                  {type === 'revenue' ? `Rs. ${row.value.toLocaleString('en-PK')}` : row.value}
                </span>
                <div
                  className="w-full max-w-16 bg-red-deep/75"
                  style={{ height: `${Math.max((row.value / max) * 200, row.value > 0 ? 8 : 0)}px` }}
                  aria-label={`${row.label}: ${row.value}`}
                />
                <span className="max-w-full truncate text-[0.62rem] text-muted-foreground" title={row.label}>
                  {row.label}
                </span>
              </div>
            ))}
            {rows.length === 0 && <p className="m-auto text-sm text-muted-foreground">No data in this range.</p>}
          </div>
        </div>

        <div className="border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Table</p>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-2">Name</th>
                <th className="py-2 text-right">Value</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-border/60">
                  <td className="py-3 text-ink">{row.label}</td>
                  <td className="py-3 text-right font-semibold text-red-deep">
                    {type === 'revenue' ? `Rs. ${row.value.toLocaleString('en-PK')}` : row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
