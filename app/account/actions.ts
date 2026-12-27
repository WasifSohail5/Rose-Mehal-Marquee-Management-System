'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { db } from '@/lib/db'
import { bookingRequests } from '@/lib/db/schema'
import {
  type BookingField,
  type BookingFormState,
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
  const values = {
    eventType: String(formData.get('eventType') ?? '').trim(),
    eventDate: String(formData.get('eventDate') ?? '').trim(),
    guests: String(formData.get('guests') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    notes: String(formData.get('notes') ?? '').trim().slice(0, 600),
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

  try {
    await db.insert(bookingRequests).values({
      userId,
      eventType: values.eventType,
      eventDate: values.eventDate,
      guests,
      phone: values.phone,
      notes: values.notes || null,
    })
  } catch (error) {
    // Postgres unique_violation on our partial index = someone already holds this date.
    const isDoubleBooking =
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: string }).code === '23505'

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

  return {
    status: 'success',
    message:
      'Your date request has been received. Our team will call you on the number you shared to confirm the details.',
    fieldErrors: {},
    values: emptyBookingValues,
    submittedAt: Date.now(),
  }
}
