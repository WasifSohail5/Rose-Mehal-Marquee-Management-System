'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  Menu,
  Palette,
  Settings,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { BrandWordmark } from '@/components/ornaments'
import { SignOutButton } from '@/components/account/sign-out-button'
import { cn } from '@/lib/utils'

const adminNav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Bookings', href: '/admin/bookings', icon: CalendarDays },
  { label: 'Food Menu', href: '/admin/food', icon: UtensilsCrossed },
  { label: 'Decoration Themes', href: '/admin/decorations', icon: Palette },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const nav = (
    <nav aria-label="Admin sections" className="mt-8 flex flex-1 flex-col gap-1.5">
      {adminNav.map((item) => {
        const active =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href)
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              'group flex h-12 items-center gap-3 border px-3.5 text-sm font-semibold transition-colors',
              active
                ? 'border-red-deep/75 bg-red-deep text-white shadow-sm'
                : 'border-transparent text-ink hover:border-red-deep/30 hover:bg-white/45',
            )}
          >
            <Icon
              className={cn(
                'size-4 shrink-0',
                active ? 'text-gold-light' : 'text-red-deep',
              )}
            />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r-2 border-gold-dark/50 bg-gold px-5 py-6 lg:flex">
        <div className="border-b border-gold-dark/35 pb-5">
          <BrandWordmark tone="gold" />
          <div className="mt-5 flex items-center gap-2 border-l-2 border-red-deep pl-3">
            <Settings className="size-3.5 text-red-deep" />
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.24em] text-red-deep">
              Administration
            </p>
          </div>
        </div>
        {nav}
        <div className="border-t border-gold-dark/35 pt-4">
          <Link
            href="/"
            className="mb-3 block px-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:text-red-deep"
          >
            View website
          </Link>
          <SignOutButton />
        </div>
      </aside>

      <div className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gold-dark/25 bg-gold px-5 lg:hidden">
        <BrandWordmark tone="gold" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          className="inline-flex size-10 items-center justify-center border border-red-deep/40 text-red-deep"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            aria-label="Close admin menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/45"
          />
          <aside className="absolute inset-y-0 left-0 flex w-[18.5rem] flex-col border-r-2 border-gold-dark/50 bg-gold px-5 py-5">
            <div className="flex items-start justify-between">
              <BrandWordmark tone="gold" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-9 items-center justify-center text-red-deep"
              >
                <X className="size-5" />
              </button>
            </div>
            {nav}
            <div className="border-t border-gold-dark/35 pt-4">
              <SignOutButton />
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
