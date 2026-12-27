'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { and, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import {
  bookingFoodSelections,
  bookingRequests,
  decorationThemes,
  foodItems,
  notifications,
} from '@/lib/db/schema'
import {
  type BookingField,
  type BookingFormState,
  calculateBookingEstimate,
  emptyBookingValues,
} from '@/lib/booking'
import { bookingEventTypes } from '@/lib/site'

function invalidState(
  message: string,
  fieldErrors: Partial<Record<BookingField, string>>,
  values: BookingFormState['values'],
): BookingFormState {
  return { status: 'error', message, fieldErrors, values, submittedAt: Date.now() }
}

export async function createBookingRequest(
  _previousState: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  const rawFoodIds = formData
    .getAll('foodItemIds')
    .map((v) => String(v).trim())
    .filter((v) => v.length > 0)
  const uniqueFoodIds = [...new Set(rawFoodIds)]

  const values = {
    eventType: String(formData.get('eventType') ?? '').trim(),
    eventDate: String(formData.get('eventDate') ?? '').trim(),
    guests: String(formData.get('guests') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    notes: String(formData.get('notes') ?? '').trim().slice(0, 600),
    decorationThemeId: String(formData.get('decorationThemeId') ?? '').trim(),
    foodItemIds: uniqueFoodIds,
  }

  const fieldErrors: Partial<Record<BookingField, string>> = {}

  if (!bookingEventTypes.includes(values.eventType as (typeof bookingEventTypes)[number])) {
    fieldErrors.eventType = 'Choose the kind of celebration you have in mind.'
  }

  const dateMatchesFormat = /^\d{4}-\d{2}-\d{2}$/.test(values.eventDate)
  const parsedDate = dateMatchesFormat ? new Date(`${values.eventDate}T00:00:00Z`) : null
  const isRealDate =
    parsedDate !== null &&
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === values.eventDate

  if (!isRealDate) {
    fieldErrors.eventDate = 'Choose the date of your event.'
  } else {
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
    const latestDate = new Date()
    latestDate.setUTCFullYear(latestDate.getUTCFullYear() + 3)
    const latest = latestDate.toISOString().slice(0, 10)

    if (values.eventDate < tomorrow) {
      fieldErrors.eventDate = 'Please choose a date from tomorrow onward.'
    } else if (values.eventDate > latest) {
      fieldErrors.eventDate = 'We plan up to three years ahead — pick a nearer date.'
    }
  }

  const guests = Number(values.guests)
  if (!Number.isInteger(guests) || guests < 50 || guests > 1500) {
    fieldErrors.guests = 'Enter a guest count between 50 and 1,500.'
  }

  if (!/^\+?[0-9][0-9\s\-()]{7,19}$/.test(values.phone)) {
    fieldErrors.phone = 'Enter a phone number we can reach you on.'
  }

  if (values.notes.length > 500) {
    fieldErrors.notes = 'Keep your note under 500 characters.'
  }

  let parsedThemeId: number | null = null
  if (values.decorationThemeId) {
    const n = Number(values.decorationThemeId)
    if (!Number.isInteger(n) || n <= 0) {
      fieldErrors.decorationThemeId = 'Choose a valid decoration theme.'
    } else {
      parsedThemeId = n
    }
  }

  const parsedFoodIds: number[] = []
  for (const rawId of uniqueFoodIds) {
    const n = Number(rawId)
    if (!Number.isInteger(n) || n <= 0) {
      fieldErrors.foodItemIds = 'One or more selected menu items are invalid.'
      break
    }
    parsedFoodIds.push(n)
  }

  if (Object.keys(fieldErrors).length > 0) {
    return invalidState('Please check the highlighted fields and try again.', fieldErrors, values)
  }

  let userId: string | null = null
  try {
    const { auth } = await import('@/lib/auth')
    const session = await auth.api.getSession({ headers: await headers() })
    userId = session?.user.id ?? null
  } catch (error) {
    console.error('[booking] Unable to verify session', error)
  }

  if (!userId) {
    return invalidState(
      'Your session has ended. Please sign in again to send a request.',
      {},
      values,
    )
  }

  // Always look up live prices & availability on the server — never trust client totals.
  let decorationPrice: string | null = null
  if (parsedThemeId !== null) {
    const [theme] = await db
      .select({ id: decorationThemes.id, price: decorationThemes.price })
      .from(decorationThemes)
      .where(and(eq(decorationThemes.id, parsedThemeId), eq(decorationThemes.isAvailable, true)))
      .limit(1)

    if (!theme) {
      return invalidState(
        'The selected decoration theme is no longer available. Please choose another.',
        { decorationThemeId: 'This decoration theme is not available.' },
        values,
      )
    }
    decorationPrice = theme.price
  }

  let selectedFoodRows: { id: number; pricePerHead: string | null }[] = []
  if (parsedFoodIds.length > 0) {
    selectedFoodRows = await db
      .select({ id: foodItems.id, pricePerHead: foodItems.pricePerHead })
      .from(foodItems)
      .where(and(inArray(foodItems.id, parsedFoodIds), eq(foodItems.isAvailable, true)))

    if (selectedFoodRows.length !== parsedFoodIds.length) {
      return invalidState(
        'One or more selected food items are no longer available. Please review your menu selection.',
        { foodItemIds: 'Some selected dishes are unavailable.' },
        values,
      )
    }
  }

  const estimate = calculateBookingEstimate({
    guests,
    decorationPrice,
    foodPricesPerHead: selectedFoodRows.map((item) => item.pricePerHead),
  })

  try {
    await db.transaction(async (tx) => {
      const [inserted] = await tx
        .insert(bookingRequests)
        .values({
          userId,
          eventType: values.eventType,
          eventDate: values.eventDate,
          guests,
          phone: values.phone,
          notes: values.notes || null,
          decorationThemeId: parsedThemeId,
          estimatedTotal: estimate.total !== null ? estimate.total.toFixed(2) : null,
        })
        .returning({ id: bookingRequests.id })

      if (selectedFoodRows.length > 0) {
        await tx.insert(bookingFoodSelections).values(
          selectedFoodRows.map((item) => ({
            bookingId: inserted.id,
            foodItemId: item.id,
          })),
        )
      }
    })
  } catch (error) {
    // Postgres unique_violation on our partial index = someone already holds this date.
    const errObj = error as { code?: string; cause?: { code?: string } } | null
    const code = errObj?.code ?? errObj?.cause?.code
    const isDoubleBooking = code === '23505'

    if (isDoubleBooking) {
      return invalidState(
        'That date is already booked. Please choose another date for your celebration.',
        { eventDate: 'This date is no longer available.' },
        values,
      )
    }

    console.error('[booking] Unable to save date request', error)
    return invalidState(
      'We could not save your request just now. Please try again in a moment.',
      {},
      values,
    )
  }

  revalidatePath('/account')
  revalidatePath('/admin/bookings')
  revalidatePath('/admin')

  return {
    status: 'success',
    message:
      estimate.total !== null
        ? `Your date request has been received (estimated total: Rs. ${estimate.total.toLocaleString('en-PK')}). Our team will call you on the number you shared to confirm the details.`
        : 'Your date request has been received. Our team will call you on the number you shared to confirm the details.',
    fieldErrors: {},
    values: emptyBookingValues,
    submittedAt: Date.now(),
  }
}

export async function cancelBookingRequest(formData: FormData): Promise<void> {
  let userId: string | null = null
  try {
    const { auth } = await import('@/lib/auth')
    const session = await auth.api.getSession({ headers: await headers() })
    userId = session?.user.id ?? null
  } catch (error) {
    console.error('[booking] Unable to verify session', error)
  }

  if (!userId) return

  const id = Number(formData.get('id'))
  if (!Number.isInteger(id) || id <= 0) return

  const [booking] = await db
    .select()
    .from(bookingRequests)
    .where(and(eq(bookingRequests.id, id), eq(bookingRequests.userId, userId)))
    .limit(1)

  if (!booking || !['pending', 'confirmed'].includes(booking.status)) return

  await db.transaction(async (tx) => {
    await tx
      .update(bookingRequests)
      .set({ status: 'cancelled', updatedAt: new Date() })
      .where(and(eq(bookingRequests.id, id), eq(bookingRequests.userId, userId)))

    await tx.insert(notifications).values({
      userId,
      bookingId: id,
      title: 'Booking cancelled',
      body: `Your booking for ${booking.eventType} on ${booking.eventDate} was cancelled.`,
    })
  })

  revalidatePath('/account')
  revalidatePath('/admin/bookings')
  revalidatePath('/admin')
}
