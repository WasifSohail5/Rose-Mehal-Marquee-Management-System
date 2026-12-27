'use server'

import { revalidatePath } from 'next/cache'
import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { foodItems } from '@/lib/db/schema'
import { requireAdmin } from '@/lib/admin'

export async function createFoodItem(formData: FormData) {
  await requireAdmin()

  const category = String(formData.get('category') ?? '').trim()
  const name = String(formData.get('name') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const priceRaw = String(formData.get('pricePerHead') ?? '').trim()

  if (!category || !name) return

  await db.insert(foodItems).values({
    category,
    name,
    description: description || null,
    pricePerHead: priceRaw || null,
  })

  revalidatePath('/admin/food')
  revalidatePath('/account')
  revalidatePath('/')
}

export async function updateFoodItem(formData: FormData) {
  await requireAdmin()

  const id = Number(formData.get('id'))
  if (!id) return

  const priceRaw = String(formData.get('pricePerHead') ?? '').trim()
  const isAvailable = formData.get('isAvailable') === 'on'

  await db
    .update(foodItems)
    .set({
      pricePerHead: priceRaw || null,
      isAvailable,
      updatedAt: new Date(),
    })
    .where(eq(foodItems.id, id))

  revalidatePath('/admin/food')
  revalidatePath('/account')
  revalidatePath('/')
}

export async function deleteFoodItem(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get('id'))
  if (!id) return
  await db.delete(foodItems).where(eq(foodItems.id, id))
  revalidatePath('/admin/food')
  revalidatePath('/account')
  revalidatePath('/')
}
