'use client'

import { useActionState, useEffect, useRef } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { createBookingRequest } from '@/app/account/actions'
import { initialBookingFormState } from '@/lib/booking'
import { bookingEventTypes } from '@/lib/site'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { btnGold, fieldClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

const labelClass = 'text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink'

const errorClass = 'text-xs font-medium text-destructive'

export function BookingForm() {
  const [state, formAction, pending] = useActionState(
    createBookingRequest,
    initialBookingFormState,
  )
  const formRef = useRef<HTMLFormElement>(null)
  const lastSuccessRef = useRef(0)

  useEffect(() => {
    if (state.status === 'success' && state.submittedAt !== lastSuccessRef.current) {
      lastSuccessRef.current = state.submittedAt
      formRef.current?.reset()
    }
  }, [state.status, state.submittedAt])

  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
  const latestDate = new Date()
  latestDate.setUTCFullYear(latestDate.getUTCFullYear() + 3)
  const latest = latestDate.toISOString().slice(0, 10)
  const { fieldErrors } = state

  return (
    <form ref={formRef} action={formAction} className="mt-7 flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="eventType" className={labelClass}>
            Celebration
          </Label>
          <select
            id="eventType"
            name="eventType"
            required
            defaultValue={state.values.eventType}
            aria-invalid={fieldErrors.eventType ? true : undefined}
            aria-describedby={fieldErrors.eventType ? 'eventType-error' : undefined}
            className={cn(fieldClass, 'pr-8')}
          >
            <option value="" disabled>
              Select an occasion
            </option>
            {bookingEventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {fieldErrors.eventType && (
            <p id="eventType-error" className={errorClass}>
              {fieldErrors.eventType}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="eventDate" className={labelClass}>
            Event date
          </Label>
          <Input
            id="eventDate"
            name="eventDate"
            type="date"
            required
            min={tomorrow}
            max={latest}
            defaultValue={state.values.eventDate}
            aria-invalid={fieldErrors.eventDate ? true : undefined}
            aria-describedby={fieldErrors.eventDate ? 'eventDate-error' : undefined}
            className={fieldClass}
          />
          {fieldErrors.eventDate && (
            <p id="eventDate-error" className={errorClass}>
              {fieldErrors.eventDate}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="guests" className={labelClass}>
            Guest count
          </Label>
          <Input
            id="guests"
            name="guests"
            type="number"
            inputMode="numeric"
            required
            min={50}
            max={1500}
            step={10}
            defaultValue={state.values.guests}
            placeholder="e.g. 350"
            aria-invalid={fieldErrors.guests ? true : undefined}
            aria-describedby={
              fieldErrors.guests ? 'guests-error' : 'guests-hint'
            }
            className={fieldClass}
          />
          {fieldErrors.guests ? (
            <p id="guests-error" className={errorClass}>
              {fieldErrors.guests}
            </p>
          ) : (
            <p id="guests-hint" className="text-xs text-muted-foreground">
              Between 50 and 1,500 guests.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" className={labelClass}>
            Phone number
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            defaultValue={state.values.phone}
            placeholder="0300 1234567"
            aria-invalid={fieldErrors.phone ? true : undefined}
            aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
            className={fieldClass}
          />
          {fieldErrors.phone && (
            <p id="phone-error" className={errorClass}>
              {fieldErrors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="notes" className={labelClass}>
          Anything we should know? <span className="font-normal normal-case tracking-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="notes"
          name="notes"
          rows={4}
          maxLength={500}
          defaultValue={state.values.notes}
          placeholder="Stage theme, menu favourites, timings…"
          aria-invalid={fieldErrors.notes ? true : undefined}
          aria-describedby={fieldErrors.notes ? 'notes-error' : undefined}
          className={cn(fieldClass, 'h-auto min-h-28 py-3')}
        />
        {fieldErrors.notes && (
          <p id="notes-error" className={errorClass}>
            {fieldErrors.notes}
          </p>
        )}
      </div>

      <div aria-live="polite" role="status">
        {state.status === 'success' && (
          <p className="flex items-start gap-3 border border-gold/60 bg-gold-wash px-4 py-3 text-sm leading-relaxed text-gold-dark">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {state.message}
          </p>
        )}
      </div>

      {state.status === 'error' && state.message && (
        <p
          role="alert"
          className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm leading-relaxed text-destructive"
        >
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className={cn(btnGold, 'w-full sm:w-auto sm:self-start')}>
        {pending ? (
          <>
            <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
            Sending request…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            Send date request
          </>
        )}
      </button>
    </form>
  )
}
