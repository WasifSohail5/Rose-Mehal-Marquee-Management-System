export type BookingField =
  | 'eventType'
  | 'eventDate'
  | 'guests'
  | 'phone'
  | 'notes'
  | 'decorationThemeId'
  | 'foodItemIds'

export type BookingFormValues = {
  eventType: string
  eventDate: string
  guests: string
  phone: string
  notes: string
  decorationThemeId: string
  foodItemIds: string[]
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
  decorationThemeId: '',
  foodItemIds: [],
}

export const initialBookingFormState: BookingFormState = {
  status: 'idle',
  message: '',
  fieldErrors: {},
  values: emptyBookingValues,
  submittedAt: 0,
}

export type SelectableFoodItem = {
  id: number
  category: string
  name: string
  description: string | null
  pricePerHead: string | null
}

export type SelectableDecorationTheme = {
  id: number
  name: string
  description: string | null
  price: string | null
  imageUrl: string | null
}

export function calculateBookingEstimate(params: {
  guests: number
  decorationPrice: string | null
  foodPricesPerHead: (string | null)[]
}): {
  decorationCost: number
  foodPerHeadTotal: number
  foodCost: number
  total: number | null
  hasAnyPrice: boolean
} {
  const decorationNum = params.decorationPrice ? Number(params.decorationPrice) : 0
  const decorationValid = Number.isFinite(decorationNum) && decorationNum > 0
  const decorationCost = decorationValid ? decorationNum : 0

  let foodPerHeadTotal = 0
  let hasFoodPrice = false
  for (const raw of params.foodPricesPerHead) {
    if (!raw) continue
    const num = Number(raw)
    if (Number.isFinite(num) && num > 0) {
      foodPerHeadTotal += num
      hasFoodPrice = true
    }
  }

  const validGuests = Number.isFinite(params.guests) && params.guests > 0 ? params.guests : 0
  const foodCost = foodPerHeadTotal * validGuests
  const hasAnyPrice = decorationValid || hasFoodPrice
  const total = hasAnyPrice ? Math.round((decorationCost + foodCost) * 100) / 100 : null

  return {
    decorationCost,
    foodPerHeadTotal,
    foodCost,
    total,
    hasAnyPrice,
  }
}
