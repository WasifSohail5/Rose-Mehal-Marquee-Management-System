'use client'

import { cancelBookingRequest } from '@/app/account/actions'

export function CancelBookingButton({ bookingId }: { bookingId: number }) {
  return (
    <form
      action={cancelBookingRequest}
      onSubmit={(event) => {
        if (!window.confirm('Cancel this booking? This action cannot be undone.')) {
          event.preventDefault()
        }
      }}
    >
      <input type="hidden" name="id" value={bookingId} />
      <button
        type="submit"
        className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-red-deep underline-offset-4 hover:underline"
      >
        Cancel booking
      </button>
    </form>
  )
}
