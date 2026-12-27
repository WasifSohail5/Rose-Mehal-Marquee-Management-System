export const btnBase =
  'inline-flex h-12 items-center justify-center gap-2.5 px-7 text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-[color,background-color,border-color,filter] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60'

export const btnGold = `${btnBase} gold-surface sheen border border-gold-bright/80 text-ink hover:brightness-105`

export const btnOutlineGold = `${btnBase} border border-gold-dark/65 bg-ivory/40 text-ink hover:border-gold-dark hover:bg-gold-dark hover:text-ivory`

export const btnOutlineLight = `${btnBase} border border-gold-light/70 text-ivory hover:border-gold-bright hover:bg-gold/20 hover:text-gold-bright`

export const btnRed = `${btnBase} sheen border border-gold-light/60 bg-red-deep text-ivory shadow-lg shadow-red-deep/20 hover:bg-red`

export const btnOutlineRed = `${btnBase} border border-red-deep/55 text-red-deep hover:border-red-deep hover:bg-red-deep hover:text-ivory`

export const fieldClass =
  'h-12 w-full rounded-none border-border bg-card px-4 text-base text-ink placeholder:text-taupe/70 focus-visible:border-gold focus-visible:ring-3 focus-visible:ring-gold/30 md:text-sm'
