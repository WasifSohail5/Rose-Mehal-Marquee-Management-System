export type BookingField = 'eventType' | 'eventDate' | 'guests' | 'phone' | 'notes'

export type BookingFormValues = {
  eventType: string
  eventDate: string
  guests: string
  phone: string
  notes: string
}

export type BookingFormState = {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors: Partial<Record<BookingField, string>>
  values: BookingFormValues
  submittedAt: number
}

export const emptyBookingValues: BookingFormValues = {
  eventType: '',
  eventDate: '',
  guests: '',
  phone: '',
  notes: '',
}

export const initialBookingFormState: BookingFormState = {
  status: 'idle',
  message: '',
  fieldErrors: {},
  values: emptyBookingValues,
  submittedAt: 0,
}
