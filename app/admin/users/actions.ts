'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'
import { requireAdmin } from '@/lib/admin'

export async function setUserBlocked(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get('id') ?? '')
  const blocked = formData.get('blocked') === 'true'
  if (!id) return

  await db.update(user).set({ blocked, updatedAt: new Date() }).where(eq(user.id, id))
  revalidatePath('/admin/users')
}
