'use client'

import { useActionState, useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { createBookingRequest } from '@/app/account/actions'
import {
  calculateBookingEstimate,
  initialBookingFormState,
  type SelectableDecorationTheme,
  type SelectableFoodItem,
} from '@/lib/booking'
import { bookingEventTypes } from '@/lib/site'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { btnGold, fieldClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

const labelClass = 'text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink'
const errorClass = 'text-xs font-medium text-destructive'

type BookingFormProps = {
  foodItems: SelectableFoodItem[]
  decorationThemes: SelectableDecorationTheme[]
}

export function BookingForm({ foodItems, decorationThemes }: BookingFormProps) {
  const [state, formAction, pending] = useActionState(
    createBookingRequest,
    initialBookingFormState,
  )
  const formRef = useRef<HTMLFormElement>(null)
  const lastSuccessRef = useRef(0)

  const [guestsInput, setGuestsInput] = useState(state.values.guests)
  const [selectedThemeId, setSelectedThemeId] = useState(state.values.decorationThemeId)
  const [selectedFoodIds, setSelectedFoodIds] = useState<string[]>(state.values.foodItemIds)

  useEffect(() => {
    if (state.status === 'success' && state.submittedAt !== lastSuccessRef.current) {
      lastSuccessRef.current = state.submittedAt
      formRef.current?.reset()
      setGuestsInput('')
      setSelectedThemeId('')
      setSelectedFoodIds([])
    } else if (state.status === 'error' && state.submittedAt !== lastSuccessRef.current) {
      setGuestsInput(state.values.guests)
      setSelectedThemeId(state.values.decorationThemeId)
      setSelectedFoodIds(state.values.foodItemIds)
    }
  }, [state])

  const groupedFood = useMemo(() => {
    const map = new Map<string, SelectableFoodItem[]>()
    for (const item of foodItems) {
      const list = map.get(item.category) ?? []
      list.push(item)
      map.set(item.category, list)
    }
    return Array.from(map.entries())
  }, [foodItems])

  const selectedTheme = useMemo(
    () => decorationThemes.find((t) => String(t.id) === selectedThemeId) ?? null,
    [decorationThemes, selectedThemeId],
  )

  const selectedFoods = useMemo(
    () => foodItems.filter((f) => selectedFoodIds.includes(String(f.id))),
    [foodItems, selectedFoodIds],
  )

  const guestsCount = Number(guestsInput)
  const estimate = useMemo(
    () =>
      calculateBookingEstimate({
        guests: Number.isFinite(guestsCount) && guestsCount > 0 ? guestsCount : 0,
        decorationPrice: selectedTheme?.price ?? null,
        foodPricesPerHead: selectedFoods.map((f) => f.pricePerHead),
      }),
    [guestsCount, selectedTheme, selectedFoods],
  )

  const toggleFood = (idStr: string) => {
    setSelectedFoodIds((prev) =>
      prev.includes(idStr) ? prev.filter((item) => item !== idStr) : [...prev, idStr],
    )
  }

  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
  const latestDate = new Date()
  latestDate.setUTCFullYear(latestDate.getUTCFullYear() + 3)
  const latest = latestDate.toISOString().slice(0, 10)
  const { fieldErrors } = state

  return (
    <form ref={formRef} action={formAction} className="mt-7 flex flex-col gap-6">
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
            value={guestsInput}
            onChange={(e) => setGuestsInput(e.target.value)}
            placeholder="e.g. 350"
            aria-invalid={fieldErrors.guests ? true : undefined}
            aria-describedby={fieldErrors.guests ? 'guests-error' : 'guests-hint'}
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

      {/* Decoration theme single-select */}
      <fieldset className="flex flex-col gap-3 border-t border-border pt-5">
        <legend className={labelClass}>
          Decoration theme{' '}
          <span className="font-normal normal-case tracking-normal text-muted-foreground">
            (optional, choose one)
          </span>
        </legend>

        {decorationThemes.length === 0 ? (
          <p className="border border-dashed border-border bg-background/60 px-4 py-3 text-xs text-muted-foreground">
            No decoration themes are currently listed. You can mention your preferred theme in the
            notes below.
          </p>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2">
            <label
              className={cn(
                'flex cursor-pointer items-start gap-3 border p-3 text-sm transition-colors',
                selectedThemeId === ''
                  ? 'border-gold-dark bg-gold-wash/60'
                  : 'border-border bg-background hover:border-gold',
              )}
            >
              <input
                type="radio"
                name="decorationThemeId"
                value=""
                checked={selectedThemeId === ''}
                onChange={() => setSelectedThemeId('')}
                className="mt-1 accent-[var(--red-deep)]"
              />
              <span>
                <span className="block font-medium text-ink">No theme selected yet</span>
                <span className="block text-xs text-muted-foreground">
                  Decide later with our team
                </span>
              </span>
            </label>

            {decorationThemes.map((theme) => {
              const idStr = String(theme.id)
              const active = selectedThemeId === idStr
              return (
                <label
                  key={theme.id}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 border p-3 text-sm transition-colors',
                    active
                      ? 'border-gold-dark bg-gold-wash/80 ring-1 ring-gold/60'
                      : 'border-border bg-background hover:border-gold',
                  )}
                >
                  <input
                    type="radio"
                    name="decorationThemeId"
                    value={idStr}
                    checked={active}
                    onChange={() => setSelectedThemeId(idStr)}
                    className="mt-1 accent-[var(--red-deep)]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-lg leading-tight text-ink">
                        {theme.name}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-red-deep">
                        {theme.price
                          ? `Rs. ${Number(theme.price).toLocaleString('en-PK')}`
                          : 'Price on request'}
                      </span>
                    </span>
                    {theme.description && (
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {theme.description}
                      </span>
                    )}
                  </span>
                </label>
              )
            })}
          </div>
        )}
        {fieldErrors.decorationThemeId && (
          <p className={errorClass}>{fieldErrors.decorationThemeId}</p>
        )}
      </fieldset>

      {/* Food items multi-select */}
      <fieldset className="flex flex-col gap-3 border-t border-border pt-5">
        <legend className={labelClass}>
          Dawat menu selection{' '}
          <span className="font-normal normal-case tracking-normal text-muted-foreground">
            (optional, choose multiple)
          </span>
        </legend>

        {groupedFood.length === 0 ? (
          <p className="border border-dashed border-border bg-background/60 px-4 py-3 text-xs text-muted-foreground">
            No food items are currently priced in the menu. You can mention your favourite dishes in
            the notes below.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {groupedFood.map(([category, items]) => (
              <div key={category} className="border border-border/80 bg-background/50 p-3.5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {category}
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {items.map((item) => {
                    const idStr = String(item.id)
                    const checked = selectedFoodIds.includes(idStr)
                    return (
                      <label
                        key={item.id}
                        className={cn(
                          'flex cursor-pointer items-start gap-2.5 border p-2.5 text-sm transition-colors',
                          checked
                            ? 'border-gold-dark bg-gold-wash/80'
                            : 'border-border bg-card hover:border-gold',
                        )}
                      >
                        <input
                          type="checkbox"
                          name="foodItemIds"
                          value={idStr}
                          checked={checked}
                          onChange={() => toggleFood(idStr)}
                          className="mt-1 accent-[var(--red-deep)]"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="font-medium text-ink">{item.name}</span>
                            <span className="shrink-0 text-[0.7rem] font-semibold text-red-deep">
                              {item.pricePerHead
                                ? `Rs. ${Number(item.pricePerHead).toLocaleString('en-PK')}/head`
                                : 'On request'}
                            </span>
                          </span>
                          {item.description && (
                            <span className="mt-0.5 block text-xs text-muted-foreground">
                              {item.description}
                            </span>
                          )}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
        {fieldErrors.foodItemIds && <p className={errorClass}>{fieldErrors.foodItemIds}</p>}
      </fieldset>

      {/* Live estimate preview (recalculated server-side on submit) */}
      {(selectedTheme || selectedFoods.length > 0) && (
        <div
          aria-live="polite"
          className="border border-gold bg-gold-wash/75 p-4 text-sm text-ink"
        >
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-red-deep">
            Live estimated total
          </p>
          <div className="mt-2.5 flex flex-col gap-1.5 text-xs sm:text-sm">
            {selectedTheme && (
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Decoration: {selectedTheme.name}</span>
                <span className="font-medium">
                  {selectedTheme.price
                    ? `Rs. ${estimate.decorationCost.toLocaleString('en-PK')}`
                    : 'On request'}
                </span>
              </div>
            )}
            {selectedFoods.length > 0 && (
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  Food ({selectedFoods.length}{' '}
                  {selectedFoods.length === 1 ? 'dish' : 'dishes'}
                  {estimate.foodPerHeadTotal > 0
                    ? ` × Rs. ${estimate.foodPerHeadTotal.toLocaleString('en-PK')}/head`
                    : ''}
                  {guestsCount > 0 ? ` × ${guestsCount.toLocaleString('en-PK')} guests` : ''})
                </span>
                <span className="font-medium">
                  {estimate.foodPerHeadTotal > 0 && guestsCount > 0
                    ? `Rs. ${estimate.foodCost.toLocaleString('en-PK')}`
                    : estimate.foodPerHeadTotal > 0
                      ? 'Enter guest count'
                      : 'On request'}
                </span>
              </div>
            )}
            <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-gold/60 pt-2">
              <span className="font-semibold text-ink">Estimated total</span>
              <span className="font-serif text-2xl font-medium text-red-deep">
                {estimate.total !== null
                  ? `Rs. ${estimate.total.toLocaleString('en-PK')}`
                  : 'Confirmed on call'}
              </span>
            </div>
          </div>
          <p className="mt-2 text-[0.7rem] text-muted-foreground">
            Final estimate is verified and stored server-side from live menu prices when you submit.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <Label htmlFor="notes" className={labelClass}>
          Anything we should know?{' '}
          <span className="font-normal normal-case tracking-normal text-muted-foreground">
            (optional)
          </span>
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
