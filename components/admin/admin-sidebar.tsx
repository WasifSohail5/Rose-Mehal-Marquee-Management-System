'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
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

export function AdminSidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean
  onToggle: () => void
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const nav = (compact: boolean) => (
    <nav aria-label="Admin sections" className="mt-6 flex flex-1 flex-col gap-1">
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
              'group flex h-10 items-center gap-3 border text-[0.78rem] font-semibold transition-colors',
              compact ? 'justify-center px-0' : 'px-3',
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
            {!compact && <span>{item.label}</span>}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <>
      <aside
        className={cn(
          'gold-metallic-header gold-shimmer fixed inset-y-0 left-0 z-40 hidden flex-col border-r-2 border-gold-dark/50 py-5 transition-[width,padding] duration-300 lg:flex',
          collapsed ? 'w-20 px-3' : 'w-64 px-4',
        )}
      >
        <div className="border-b border-gold-dark/35 pb-4">
          {collapsed ? (
            <div className="flex h-10 items-center justify-center font-serif text-xl font-semibold text-red-deep">
              RM
            </div>
          ) : (
            <BrandWordmark tone="gold" />
          )}
          {!collapsed && (
          <div className="mt-4 flex items-center gap-2 border-l-2 border-red-deep pl-3">
            <Settings className="size-3.5 text-red-deep" />
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-red-deep">
              Administration
            </p>
          </div>
          )}
        </div>
        {nav(collapsed)}
        <div className="border-t border-gold-dark/35 pt-4">
          {!collapsed && (
            <Link
              href="/"
              className="mb-3 block px-3 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink hover:text-red-deep"
            >
              View website
            </Link>
          )}
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'}
            title={collapsed ? 'Open sidebar' : 'Close sidebar'}
            className="mb-3 flex h-9 w-full items-center justify-center border border-red-deep/35 text-red-deep transition-colors hover:bg-red-deep hover:text-white"
          >
            {collapsed ? <ChevronRight className="size-4" /> : (
              <>
                <ChevronLeft className="size-4" />
                {!collapsed && <span className="ml-2 text-[0.62rem] font-bold uppercase tracking-[0.12em]">Collapse</span>}
              </>
            )}
          </button>
          <div className={cn(collapsed && '[&>button]:justify-center [&>button]:px-0 [&>button]:text-[0]')}>
            <SignOutButton />
          </div>
        </div>
      </aside>

      <div className="gold-metallic-header gold-shimmer sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gold-dark/25 px-5 lg:hidden">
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
          <aside className="gold-metallic-header gold-shimmer absolute inset-y-0 left-0 flex w-[18.5rem] flex-col border-r-2 border-gold-dark/50 px-5 py-5">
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
            {nav(false)}
            <div className="border-t border-gold-dark/35 pt-4">
              <SignOutButton />
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
