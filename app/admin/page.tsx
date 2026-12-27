import type { Metadata } from 'next'
import Link from 'next/link'
import { desc, eq, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { bookingRequests, foodItems, decorationThemes } from '@/lib/db/schema'
import { CalendarCheck, ChefHat, Palette } from 'lucide-react'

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
    {
      label: 'Pending requests',
      value: pendingCount,
      href: '/admin/bookings',
      icon: CalendarCheck,
      tone: 'bg-red-deep text-white',
    },
    {
      label: 'Food menu items',
      value: foodCount,
      href: '/admin/food',
      icon: ChefHat,
      tone: 'gold-metallic-header gold-shimmer text-ink',
    },
    {
      label: 'Decoration themes',
      value: themeCount,
      href: '/admin/decorations',
      icon: Palette,
      tone: 'border border-gold/70 bg-white text-red-deep',
    },
  ]

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.24em] text-gold-dark">
            Admin Dashboard
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light text-ink">Overview</h1>
        </div>
        <div className="border-l-2 border-red-deep pl-4 text-right">
          <p className="text-xs text-muted-foreground">Rose Mehal</p>
          <p className="text-sm font-semibold text-ink">Operations</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group border border-gold/35 bg-white p-5 shadow-sm transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-5xl leading-none text-ink">{stat.value}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
              <span className={`inline-flex size-12 items-center justify-center ${stat.tone}`}>
                <stat.icon className="size-5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-8 border border-gold/35 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gold/25 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-dark">
              Live bookings
            </p>
            <h2 className="mt-1 font-serif text-2xl font-light text-ink">Recent requests</h2>
          </div>
          <Link
            href="/admin/bookings"
            className="text-xs font-bold uppercase tracking-[0.14em] text-red-deep hover:text-gold-dark"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-gold/20 bg-[#fbf7ef] text-[0.62rem] font-bold uppercase tracking-[0.14em] text-gold-dark">
              <tr>
                <th className="px-5 py-3.5 sm:px-6">Event</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Guests</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/15">
              {recentBookings.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                    No booking requests yet.
                  </td>
                </tr>
              ) : (
                recentBookings.map((booking) => (
                  <tr key={booking.id} className="text-ink hover:bg-gold-wash/35">
                    <td className="px-5 py-4 font-medium sm:px-6">{booking.eventType}</td>
                    <td className="px-5 py-4 text-muted-foreground">{booking.eventDate}</td>
                    <td className="px-5 py-4">{booking.guests}</td>
                    <td className="px-5 py-4 text-muted-foreground">{booking.phone}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex border px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] ${
                          booking.status === 'confirmed'
                            ? 'border-gold bg-gold-wash text-gold-dark'
                            : booking.status === 'cancelled'
                              ? 'border-red-deep/30 bg-red-deep/5 text-red-deep'
                              : 'border-gold/50 bg-white text-ink'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
