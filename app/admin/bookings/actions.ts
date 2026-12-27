'use server'

import { revalidatePath } from 'next/cache'
import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { bookingRequests, notifications } from '@/lib/db/schema'
import { requireAdmin } from '@/lib/admin'

const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'] as const

export async function updateBookingStatus(formData: FormData) {
  await requireAdmin()

  const id = Number(formData.get('id'))
  const status = String(formData.get('status') ?? '')
  if (!id || !validStatuses.includes(status as (typeof validStatuses)[number])) return

  const [booking] = await db
    .select()
    .from(bookingRequests)
    .where(eq(bookingRequests.id, id))
    .limit(1)
  if (!booking) return

  await db
    .update(bookingRequests)
    .set({ status, updatedAt: new Date() })
    .where(eq(bookingRequests.id, id))

  const statusMessage: Record<string, string> = {
    confirmed: `Your date request for ${booking.eventType} on ${booking.eventDate} has been confirmed.`,
    cancelled: `Your date request for ${booking.eventType} on ${booking.eventDate} was cancelled.`,
    completed: `We hope your ${booking.eventType} celebration was wonderful!`,
  }

  if (statusMessage[status]) {
    await db.insert(notifications).values({
      userId: booking.userId,
      bookingId: booking.id,
      title: 'Booking update',
      body: statusMessage[status],
    })
  }

  revalidatePath('/admin/bookings')
  revalidatePath('/admin')
  revalidatePath('/account')
}

export async function setEstimatedTotal(formData: FormData) {
  await requireAdmin()

  const id = Number(formData.get('id'))
  const totalRaw = String(formData.get('estimatedTotal') ?? '').trim()
  const advanceRaw = String(formData.get('advancePercent') ?? '').trim()
  if (!id) return

  const estimatedTotal = totalRaw ? totalRaw : null
  const advancePercent = advanceRaw ? Number(advanceRaw) : null

  await db
    .update(bookingRequests)
    .set({
      estimatedTotal,
      advancePercent: advancePercent && advancePercent > 0 && advancePercent <= 100 ? advancePercent : null,
      updatedAt: new Date(),
    })
    .where(eq(bookingRequests.id, id))

  revalidatePath('/admin/bookings')
}
