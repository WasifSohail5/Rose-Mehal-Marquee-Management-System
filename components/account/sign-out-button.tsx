'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

export function SignOutButton() {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  const handleSignOut = async () => {
    setBusy(true)
    const result = await authClient.signOut()
    if (result?.error) {
      setBusy(false)
      return
    }
    router.replace('/')
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={busy}
      className="inline-flex h-10 items-center gap-2 border border-red-deep/55 bg-ivory/40 px-4 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-red-deep transition-colors hover:border-red-deep hover:bg-red-deep hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-60"
    >
      <LogOut className="size-4" aria-hidden="true" />
      {busy ? 'Signing out…' : 'Sign out'}
    </button>
  )
}
