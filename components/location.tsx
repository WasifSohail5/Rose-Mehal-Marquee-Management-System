import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CalendarDays, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { site } from '@/lib/site'
import { btnGold, btnOutlineRed } from '@/lib/styles'

export function Location() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-gold-wash py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <p className="eyebrow flex items-center gap-2.5 text-gold-dark">
            <span aria-hidden="true" className="h-px w-6 bg-red-deep" />
            Visit
          </p>
          <h2
            id="visit-title"
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
          >
            Find us in <span className="gold-foil-deep italic">Gujar Khan</span>
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Rose Mehal Marquee sits in Gujar Khan, Punjab — an easy drive from Rawalpindi and
            Islamabad for a night that feels a world away.
          </p>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            The exact venue pin is shared with every confirmed booking. Reserve a date and our team
            will send directions straight to you.
          </p>

          <dl className="mt-10 flex flex-col gap-6 border-y border-border py-6">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="eyebrow text-muted-foreground">Address</dt>
                <dd className="mt-1 font-serif text-2xl text-red-deep">
                  Gujar Khan, Punjab, Pakistan
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CalendarDays className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="eyebrow text-muted-foreground">Visits</dt>
                <dd className="mt-1 text-base text-ink">
                  Site visits by appointment — reserve a date first
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="eyebrow text-muted-foreground">Call or WhatsApp</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-serif text-2xl text-red-deep">
                  <a href={site.phoneHref} className="hover:text-gold-dark">
                    {site.phone}
                  </a>
                  <a
                    href={site.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base font-sans text-gold hover:text-gold-dark"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Chat now
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="eyebrow text-muted-foreground">Email</dt>
                <dd className="mt-1 text-base text-ink">
                  <a href={`mailto:${site.email}`} className="hover:text-gold-dark">
                    {site.email}
                  </a>
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/account" className={btnGold}>
              Reserve your date
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={site.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutlineRed}
            >
              Open in Google Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <div className="gold-glow border-2 border-gold bg-card p-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <iframe
                src={site.mapEmbedUrl}
                title={`Map of ${site.locality}, ${site.region}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="eyebrow text-muted-foreground">Gujar Khan · Punjab</p>
            <p className="text-xs text-muted-foreground">Exact pin shared on confirmation</p>
          </div>
        </div>
      </div>
    </section>
  )
}
