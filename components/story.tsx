import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { btnOutlineRed } from '@/lib/styles'
import { Diamond } from '@/components/ornaments'

const highlights = [
  {
    title: 'Décor dressed to your theme',
    copy: 'Stages, florals and lighting styled for your night — rose, marigold or ivory.',
  },
  {
    title: 'A dawat that tastes like home',
    copy: 'Qorma, karahi, biryani and mithai cooked fresh in our own kitchens.',
  },
  {
    title: 'One address for every mehfil',
    copy: 'Mehndi, baraat, nikah, walima and aqeeqa — all under one roof.',
  },
]

export function Story() {
  return (
    <section id="mehal" aria-labelledby="mehal-title" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative pb-16 pr-6 sm:pr-10">
            <div className="arch gold-glow relative aspect-[4/5] w-[86%] overflow-hidden border-2 border-gold">
              <Image
                src="/media/images/stage-rose.jpg"
                alt="Rose-draped stage with golden thrones and crystal chandeliers inside Rose Mehal Marquee"
                fill
                sizes="(min-width: 1024px) 38vw, 85vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[44%] max-w-[15rem] border-[6px] border-background shadow-2xl shadow-gold-deep/20">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/media/images/entrance.jpg"
                  alt="The illuminated entrance gateway at dusk"
                  fill
                  sizes="(min-width: 1024px) 15rem, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
            Dusk at the gateway · Gujar Khan
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-2.5 text-gold-dark">
            <span aria-hidden="true" className="h-px w-6 bg-red-deep" />
            The Mehal
          </p>
          <h2
            id="mehal-title"
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
          >
            A little palace for your <span className="gold-foil-deep italic">once-in-a-lifetime</span>.
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Rose Mehal Marquee is a celebration house in the heart of Gujar Khan — built around a
            rose-draped stage, a candlelit hall and a kitchen that knows its qorma. From the first
            mehndi to the final walima, you celebrate and we look after everything else.
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-4">
                <Diamond className="mt-3 text-gold" />
                <div>
                  <h3 className="font-serif text-2xl leading-snug text-red-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Link href="/account" className={btnOutlineRed}>
              Plan your event
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Up to 1,500 guests · Valet parking · In-house dawat
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
