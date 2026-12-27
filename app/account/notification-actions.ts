'use server'

import { headers } from 'next/headers'
import { and, desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { notifications } from '@/lib/db/schema'

async function getUserId() {
  try {
    const { auth } = await import('@/lib/auth')
    const session = await auth.api.getSession({ headers: await headers() })
    return session?.user.id ?? null
  } catch {
    return null
  }
}

export async function getNotifications() {
  const userId = await getUserId()
  if (!userId) return []

  return db
    .select({
      id: notifications.id,
      title: notifications.title,
      body: notifications.body,
      isRead: notifications.isRead,
      createdAt: notifications.createdAt,
    })
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(30)
}

export async function markNotificationsRead() {
  const userId = await getUserId()
  if (!userId) return

  await db
    .update(notifications)
    .set({ isRead: true })
    .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)))
}
