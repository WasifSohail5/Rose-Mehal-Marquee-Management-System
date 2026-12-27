import Link from 'next/link'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { brandFooterLinks, navLinks, site } from '@/lib/site'
import { BrandWordmark } from '@/components/ornaments'

export function SiteFooter() {
  return (
    <footer className="gold-metallic-soft border-t-4 border-t-red-deep pb-8 pt-16 text-ink/85">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandWordmark tone="gold" />
            <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed">
              {site.tagline} A marriage banquet and celebration hall in {site.locality},{' '}
              {site.region}.
            </p>
            <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-red-deep">
              Walima · Baraat · Mehndi · Nikah · Aqeeqa
            </p>
          </div>

          <nav aria-label="Explore" className="md:col-span-2">
            <h2 className="eyebrow text-red-deep">Explore</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-red-deep focus-visible:text-red-deep"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Plan" className="md:col-span-2">
            <h2 className="eyebrow text-red-deep">Plan</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {brandFooterLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-red-deep focus-visible:text-red-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-red-deep">Visit</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed">
              Rose Mehal Marquee
              <br />
              {site.locality}, {site.region}
            </address>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Exact venue pin shared with every confirmed booking.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2 transition-colors hover:text-red-deep focus-visible:text-red-deep"
                >
                  <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-red-deep focus-visible:text-red-deep"
                >
                  <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-red-deep transition-colors hover:text-red"
                >
                  <MessageCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-red-deep/20 pt-6 text-xs text-ink/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>{site.locality} · Punjab · Pakistan</p>
        </div>
      </div>
    </footer>
  )
}
