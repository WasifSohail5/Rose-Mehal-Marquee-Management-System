import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Diamond({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-1.5 shrink-0 rotate-45 bg-current', className)}
    />
  )
}

export function Ornament({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex items-center gap-3', className)}>
      <span className="h-px w-12 bg-current opacity-60" />
      <Diamond />
      <span className="h-px w-12 bg-current opacity-60" />
    </span>
  )
}

type BrandProps = {
  tone?: 'light' | 'dark' | 'gold'
  className?: string
  asLink?: boolean
}

export function BrandWordmark({ tone = 'light', className, asLink = true }: BrandProps) {
  const isGoldBg = tone === 'gold'
  const isLight = tone === 'light'

  const content = (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 48 52"
        className={cn(
          'size-9 shrink-0 sm:size-10',
          isLight
            ? 'text-gold-light drop-shadow-[0_0_10px_rgba(246,220,142,0.5)]'
            : isGoldBg
              ? 'text-red-deep drop-shadow-[0_1px_0_rgba(255,246,201,0.75)]'
              : 'text-gold-dark',
        )}
        fill="none"
      >
        <path d="M7 47V25h5v22M36 47V25h5v22M4 47h40M14 47V26a10 10 0 0 1 20 0v21M19 47V33a5 5 0 0 1 10 0v14M24 7v5m-2.5-2.5h5M8 20h5m22 0h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 26a6 6 0 0 1 12 0M5 22l4-4 4 4m22 0 4-4 4 4M22 15l2-3 2 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="flex flex-col gap-0.5">
        <span className="font-serif text-[1.45rem] leading-none tracking-[-0.02em] sm:text-[1.6rem]">
          {isLight ? (
            <span className="text-ivory [text-shadow:0_1px_8px_rgba(28,19,4,0.55)]">Rose</span>
          ) : isGoldBg ? (
            <span className="font-semibold text-red-deep [text-shadow:0_1px_0_rgba(255,246,201,0.6)]">Rose</span>
          ) : (
            <span className="rose-foil">Rose</span>
          )}{' '}
          <span
            className={
              isLight
                ? 'gold-foil gold-shine italic'
                : isGoldBg
                  ? 'font-medium text-ink italic [text-shadow:0_1px_0_rgba(255,246,201,0.55)]'
                  : 'gold-foil-deep italic'
            }
          >
            Mehal
          </span>
        </span>
        <span
          className={cn(
            'pl-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.38em]',
            isLight ? 'text-gold-light' : isGoldBg ? 'text-ink/85' : 'text-gold-dark',
          )}
        >
          Marquee
        </span>
      </span>
    </>
  )

  const classes = cn('inline-flex items-center gap-2 whitespace-nowrap', className)

  if (!asLink) {
    return <span className={classes}>{content}</span>
  }

  return (
    <Link href="/" className={classes} aria-label="Rose Mehal Marquee — home">
      {content}
    </Link>
  )
}
