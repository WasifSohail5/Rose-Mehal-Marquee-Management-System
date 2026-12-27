'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { AuthShell } from '@/components/auth/auth-shell'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { btnGold, fieldClass } from '@/lib/styles'

export default function ForgotPasswordPage() {
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setMessage('')
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '')
    await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setMessage('If this email exists, a password reset link has been sent.')
    setPending(false)
  }

  return (
    <AuthShell image="/media/images/stage-rose.jpg" imageAlt="Rose Mehal stage">
      <div className="w-full max-w-md">
        <p className="eyebrow text-gold-dark">Account recovery</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-ink">Forgot password</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Enter your account email and we will send you a reset link.
        </p>
        <form onSubmit={submit} className="mt-8 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink">
              Email
            </Label>
            <Input id="email" name="email" type="email" required className={fieldClass} />
          </div>
          {message && (
            <p className="border border-gold/60 bg-gold-wash px-3 py-2 text-sm text-gold-dark">{message}</p>
          )}
          <button type="submit" disabled={pending} className={btnGold}>
            {pending && <Loader2 className="size-4 animate-spin" />}
            Send reset link
          </button>
        </form>
        <Link href="/sign-in" className="mt-6 inline-block text-sm font-semibold text-red-deep underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      </div>
    </AuthShell>
  )
}
