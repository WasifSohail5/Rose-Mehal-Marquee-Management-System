import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { btnRed, btnOutlineGold } from '@/lib/styles'
import { Ornament } from '@/components/ornaments'
import { cn } from '@/lib/utils'

export function CtaBand() {
  return (
    <section
      aria-labelledby="cta-title"
      className="gold-metallic gold-shimmer relative overflow-hidden border-y-2 border-red-deep/75 py-24 text-center text-ink sm:py-28"
    >
      <div className="relative mx-auto max-w-3xl px-6">
        <Ornament className="text-red-deep" />
        <p className="eyebrow mt-6 text-red-deep">Reservations</p>
        <h2
          id="cta-title"
          className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
        >
          Your date deserves <span className="italic text-red-deep">a mehal</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink/85">
          Tell us your event, your date and your guest count — we will take care of the stage, the
          dawat and every little detail in between.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/account" className={cn(btnRed, 'focus-visible:ring-offset-gold')}>
            Reserve your date
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/sign-up"
            className={cn(btnOutlineGold, 'focus-visible:ring-offset-gold')}
          >
            Create a guest account
          </Link>
        </div>
      </div>
    </section>
  )
}
