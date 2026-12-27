'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/lib/site'
import { btnRed } from '@/lib/styles'
import { cn } from '@/lib/utils'
import { authClient } from '@/lib/auth-client'
import { BrandWordmark } from '@/components/ornaments'
import { NotificationBell } from '@/components/account/notification-bell'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { data: session } = authClient.useSession()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'gold-metallic-header gold-shimmer fixed inset-x-0 top-0 z-50 border-b-2 border-red-deep/75 transition-shadow duration-500',
        solid && 'shadow-[0_14px_30px_-14px_rgba(94,63,7,0.45)]',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <BrandWordmark tone="gold" />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:text-red-deep focus-visible:text-red-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {session?.user && <NotificationBell />}
          <Link
            href={session?.user ? '/account' : '/sign-in'}
            className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink underline-offset-4 transition-colors hover:text-red-deep hover:underline"
          >
            {session?.user ? 'My Account' : 'Sign In'}
          </Link>
          <Link href="/account" className={cn(btnRed, 'h-10 px-5 text-[0.65rem]')}>
            Reserve a Date
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex size-10 items-center justify-center border border-red-deep/45 text-red-deep transition-colors hover:border-red-deep hover:bg-red-deep hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-deep lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="gold-metallic-soft max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-gold-dark/30 px-5 pb-8 pt-4 sm:px-8 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-red-deep/15 py-3.5 font-serif text-2xl text-ink transition-colors hover:text-red-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          {session?.user && (
            <div className="flex justify-end">
              <NotificationBell />
            </div>
          )}
          <Link
            href={session?.user ? '/account' : '/sign-in'}
            onClick={() => setOpen(false)}
            className="inline-flex h-11 items-center justify-center border border-red-deep/50 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-red-deep transition-colors hover:bg-red-deep hover:text-ivory"
          >
            {session?.user ? 'My Account' : 'Sign In'}
          </Link>
          <Link href="/account" onClick={() => setOpen(false)} className={btnRed}>
            Reserve a Date
          </Link>
        </div>
      </div>
    </header>
  )
}
