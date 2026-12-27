'use server'

import { revalidatePath } from 'next/cache'
import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { decorationThemes } from '@/lib/db/schema'
import { requireAdmin } from '@/lib/admin'

export async function createDecorationTheme(formData: FormData) {
  await requireAdmin()

  const name = String(formData.get('name') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const imageUrl = String(formData.get('imageUrl') ?? '').trim()
  const priceRaw = String(formData.get('price') ?? '').trim()
  if (!name) return

  await db.insert(decorationThemes).values({
    name,
    description: description || null,
    price: priceRaw || null,
    imageUrl: imageUrl || null,
  })

  revalidatePath('/admin/decorations')
  revalidatePath('/account')
  revalidatePath('/')
}

export async function updateDecorationTheme(formData: FormData) {
  await requireAdmin()

  const id = Number(formData.get('id'))
  if (!id) return

  const priceRaw = String(formData.get('price') ?? '').trim()
  const isAvailable = formData.get('isAvailable') === 'on'
  const imageUrl = String(formData.get('imageUrl') ?? '').trim()

  await db
    .update(decorationThemes)
    .set({ price: priceRaw || null, imageUrl: imageUrl || null, isAvailable, updatedAt: new Date() })
    .where(eq(decorationThemes.id, id))

  revalidatePath('/admin/decorations')
  revalidatePath('/account')
  revalidatePath('/')
}

export async function deleteDecorationTheme(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get('id'))
  if (!id) return
  await db.delete(decorationThemes).where(eq(decorationThemes.id, id))
  revalidatePath('/admin/decorations')
  revalidatePath('/account')
  revalidatePath('/')
}
