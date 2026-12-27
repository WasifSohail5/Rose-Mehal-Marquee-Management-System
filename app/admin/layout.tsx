import type { ReactNode } from 'react'
import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { BrandWordmark } from '@/components/ornaments'
import { SignOutButton } from '@/components/account/sign-out-button'

// Every /admin page reads the live session and live booking/pricing data —
// never statically cache or prerender this section.
export const dynamic = 'force-dynamic'

const adminNav = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Bookings', href: '/admin/bookings' },
  { label: 'Food Menu', href: '/admin/food' },
  { label: 'Decoration Themes', href: '/admin/decorations' },
  { label: 'Users', href: '/admin/users' },
  { label: 'Reports', href: '/admin/reports' },
]

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin()

  return (
    <div className="min-h-svh bg-background">
      <header className="gold-metallic-header gold-shimmer border-b-2 border-red-deep/75">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-10">
          <div className="flex items-center gap-8">
            <BrandWordmark tone="gold" />
            <span className="eyebrow hidden text-red-deep sm:inline">Admin</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/"
              className="hidden text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:text-red-deep focus-visible:text-red-deep sm:inline"
            >
              View site
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <nav aria-label="Admin sections" className="mb-10 flex flex-wrap gap-2 border-b border-border pb-4">
          {adminNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border border-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-gold hover:text-gold-dark"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  )
}
