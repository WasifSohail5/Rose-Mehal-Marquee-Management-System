import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { site } from '@/lib/site'
import { btnGold, btnOutlineLight } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-black text-ivory"
    >
      <video
        className="hero-video absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/media/video/rose-mehal-hero-new.mp4" type="video/mp4" />
      </video>

      <div className="relative flex flex-1 items-center justify-center px-6 pb-14 pt-28 sm:pt-32 lg:pt-36 [@media(max-height:640px)]:pb-6 [@media(max-height:640px)]:pt-24">
        <div className="flex max-w-4xl flex-col items-center text-center">
          <p
            className="hero-rise eyebrow text-gold-light [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]"
            style={{ animationDelay: '60ms' }}
          >
            {site.locality} · {site.region}
          </p>

          <h1
            id="hero-title"
            className="hero-rise mt-6 text-balance font-serif text-[clamp(3.5rem,min(12vw,18vh),9.5rem)] font-light leading-[0.86] tracking-[-0.025em] [@media(max-height:640px)]:mt-3"
            style={{ animationDelay: '160ms' }}
          >
            <span className="text-ivory [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.75))_drop-shadow(0_10px_28px_rgba(0,0,0,0.8))]">
              Rose
            </span>{' '}
            <span className="gold-foil gold-shine italic [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.75))_drop-shadow(0_10px_30px_rgba(0,0,0,0.8))]">
              Mehal
            </span>
          </h1>

          <div
            className="hero-line mt-7 flex w-64 items-center gap-3 sm:w-80 [@media(max-height:640px)]:mt-4"
            style={{ animationDelay: '400ms' }}
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-bright" />
            <span className="size-2 rotate-45 bg-red-deep ring-1 ring-gold-bright shadow-[0_0_12px_rgba(255,230,140,0.85)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-bright" />
          </div>

          <p
            className="hero-rise mt-5 pl-[0.62em] text-[0.78rem] font-semibold uppercase tracking-[0.62em] text-gold-light sm:text-sm [@media(max-height:640px)]:mt-3 [text-shadow:0_1px_12px_rgba(0,0,0,0.9)]"
            style={{ animationDelay: '470ms' }}
          >
            Marquee
          </p>

          <p
            className="hero-rise mt-6 max-w-xl text-pretty text-base leading-relaxed text-ivory [text-shadow:0_2px_14px_rgba(0,0,0,0.95)] sm:text-lg [@media(max-height:640px)]:mt-3"
            style={{ animationDelay: '560ms' }}
          >
            {site.tagline}
          </p>

          <div
            className="hero-rise mt-10 flex flex-col items-center gap-3 sm:flex-row [@media(max-height:640px)]:mt-5"
            style={{ animationDelay: '680ms' }}
          >
            <Link
              href="/account"
              className={cn(btnGold, 'focus-visible:ring-offset-ink')}
            >
              Reserve your date
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#mehal"
              className={cn(
                btnOutlineLight,
                'bg-black/25 backdrop-blur-[2px] hover:bg-black/45 [text-shadow:0_1px_6px_rgba(0,0,0,0.7)] focus-visible:ring-offset-ink',
              )}
            >
              Explore the Mehal
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-6 pb-8 sm:px-10 [@media(max-height:640px)]:pb-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 border-t border-ivory/35 pt-5 [@media(max-height:640px)]:pt-3">
          <p className="eyebrow hidden text-ivory [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] md:block">
            Walima · Baraat · Mehndi · Nikah · Aqeeqa
          </p>
          <p className="eyebrow whitespace-nowrap text-ivory [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] md:hidden">
            {site.locality} · Punjab
          </p>
          <a
            href="#mehal"
            className="eyebrow inline-flex items-center gap-2 whitespace-nowrap text-ivory transition-colors [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] hover:text-gold-light focus-visible:text-gold-light"
          >
            Scroll to enter
            <ChevronDown className="size-4 motion-safe:animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
