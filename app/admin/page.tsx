import type { Metadata } from 'next'
import Link from 'next/link'
import { desc, eq, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { bookingRequests, foodItems, decorationThemes } from '@/lib/db/schema'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
}

export default async function AdminDashboardPage() {
  const [pendingCount, foodCount, themeCount, recentBookings] = await Promise.all([
    db
      .select({ count: sql<number>`count(*)` })
      .from(bookingRequests)
      .where(eq(bookingRequests.status, 'pending'))
      .then((rows) => Number(rows[0]?.count ?? 0)),
    db
      .select({ count: sql<number>`count(*)` })
      .from(foodItems)
      .then((rows) => Number(rows[0]?.count ?? 0)),
    db
      .select({ count: sql<number>`count(*)` })
      .from(decorationThemes)
      .then((rows) => Number(rows[0]?.count ?? 0)),
    db
      .select()
      .from(bookingRequests)
      .orderBy(desc(bookingRequests.createdAt))
      .limit(8),
  ])

  const stats = [
    { label: 'Pending requests', value: pendingCount, href: '/admin/bookings' },
    { label: 'Food menu items', value: foodCount, href: '/admin/food' },
    { label: 'Decoration themes', value: themeCount, href: '/admin/decorations' },
  ]

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-ink">Overview</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="border border-border bg-card p-6 transition-colors hover:border-gold"
          >
            <p className="text-4xl font-serif text-gold-dark">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {stat.label}
            </p>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 font-serif text-2xl font-light text-ink">Recent requests</h2>
      <div className="mt-4 overflow-x-auto border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-gold-wash text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
            <tr>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Guests</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recentBookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">
                  No booking requests yet.
                </td>
              </tr>
            ) : (
              recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="px-4 py-3">{booking.eventType}</td>
                  <td className="px-4 py-3">{booking.eventDate}</td>
                  <td className="px-4 py-3">{booking.guests}</td>
                  <td className="px-4 py-3">{booking.phone}</td>
                  <td className="px-4 py-3 capitalize">{booking.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Link
        href="/admin/bookings"
        className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark hover:text-red-deep"
      >
        View all bookings →
      </Link>
    </div>
  )
}
