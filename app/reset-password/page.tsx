'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { AuthShell } from '@/components/auth/auth-shell'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { btnGold, fieldClass } from '@/lib/styles'

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <AuthShell image="/media/images/stage-rose.jpg" imageAlt="Rose Mehal stage">
          <p className="text-sm text-muted-foreground">Loading reset form…</p>
        </AuthShell>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  )
}

function ResetPasswordContent() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setError('')
    setMessage('')
    const form = new FormData(event.currentTarget)
    const newPassword = String(form.get('newPassword') ?? '')
    const confirmPassword = String(form.get('confirmPassword') ?? '')
    if (newPassword !== confirmPassword) {
      setError('The passwords do not match.')
      setPending(false)
      return
    }
    if (!token) {
      setError('This reset link is invalid or expired.')
      setPending(false)
      return
    }
    const result = await authClient.resetPassword({ newPassword, token })
    if (result.error) setError(result.error.message ?? 'The password could not be reset.')
    else setMessage('Password reset successfully. You can now sign in.')
    setPending(false)
  }

  return (
    <AuthShell image="/media/images/stage-rose.jpg" imageAlt="Rose Mehal stage">
      <div className="w-full max-w-md">
        <p className="eyebrow text-gold-dark">Account recovery</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-ink">Reset password</h1>
        <form onSubmit={submit} className="mt-8 flex flex-col gap-5">
          {(['newPassword', 'confirmPassword'] as const).map((name) => (
            <div key={name} className="flex flex-col gap-2">
              <Label htmlFor={name} className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink">
                {name === 'newPassword' ? 'New password' : 'Confirm password'}
              </Label>
              <Input id={name} name={name} type="password" required minLength={8} className={fieldClass} />
            </div>
          ))}
          {error && <p className="border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{error}</p>}
          {message && <p className="border border-gold/60 bg-gold-wash px-3 py-2 text-sm text-gold-dark">{message}</p>}
          <button type="submit" disabled={pending} className={btnGold}>
            {pending && <Loader2 className="size-4 animate-spin" />}
            Reset password
          </button>
        </form>
      </div>
    </AuthShell>
  )
}
