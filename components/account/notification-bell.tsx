'use client'

import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'
import {
  getNotifications,
  markNotificationsRead,
} from '@/app/account/notification-actions'

type NotificationRow = Awaited<ReturnType<typeof getNotifications>>[number]

export function NotificationBell() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<NotificationRow[]>([])

  const refresh = async () => {
    setItems(await getNotifications())
  }

  useEffect(() => {
    void refresh()
  }, [])

  const unreadCount = items.filter((item) => !item.isRead).length

  const toggle = async () => {
    if (!open) {
      await refresh()
      await markNotificationsRead()
      setItems((current) => current.map((item) => ({ ...item, isRead: true })))
    }
    setOpen((value) => !value)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-label={`${unreadCount} unread notifications`}
        aria-expanded={open}
        className="relative inline-flex size-10 items-center justify-center border border-red-deep/45 text-red-deep transition-colors hover:border-red-deep hover:bg-red-deep hover:text-ivory"
      >
        <Bell className="size-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center rounded-full bg-red-deep px-1 text-[0.58rem] font-bold text-ivory">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-[60] w-[min(22rem,calc(100vw-2.5rem))] border border-gold/60 bg-ivory shadow-xl">
          <div className="border-b border-border px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Notifications
            </p>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {items.length === 0 ? (
              <p className="px-4 py-5 text-sm text-muted-foreground">No notifications yet.</p>
            ) : (
              items.map((item) => (
                <article key={item.id} className="border-b border-border/70 px-4 py-3 last:border-b-0">
                  <p className="font-medium text-ink">{item.title}</p>
                  {item.body && (
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  )}
                  <time className="mt-2 block text-[0.62rem] uppercase tracking-wide text-taupe">
                    {new Intl.DateTimeFormat('en-PK', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    }).format(new Date(item.createdAt))}
                  </time>
                </article>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
