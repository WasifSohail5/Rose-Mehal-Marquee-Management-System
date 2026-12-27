'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { btnGold, fieldClass } from '@/lib/styles'

export function ChangePasswordForm() {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setError('')
    setMessage('')
    const form = new FormData(event.currentTarget)
    const currentPassword = String(form.get('currentPassword') ?? '')
    const newPassword = String(form.get('newPassword') ?? '')
    const confirmPassword = String(form.get('confirmPassword') ?? '')

    if (newPassword !== confirmPassword) {
      setError('The new passwords do not match.')
      setPending(false)
      return
    }

    const result = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: false,
    })
    if (result.error) {
      setError(result.error.message ?? 'The password could not be changed.')
    } else {
      setMessage('Password changed successfully.')
      event.currentTarget.reset()
    }
    setPending(false)
  }

  return (
    <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
      {(['currentPassword', 'newPassword', 'confirmPassword'] as const).map((name) => (
        <div key={name} className="flex flex-col gap-2">
          <Label htmlFor={name} className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink">
            {name === 'currentPassword'
              ? 'Current password'
              : name === 'newPassword'
                ? 'New password'
                : 'Confirm new password'}
          </Label>
          <Input
            id={name}
            name={name}
            type="password"
            required
            minLength={8}
            autoComplete={name === 'currentPassword' ? 'current-password' : 'new-password'}
            className={fieldClass}
          />
        </div>
      ))}
      {error && <p className="border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{error}</p>}
      {message && <p className="border border-gold/60 bg-gold-wash px-3 py-2 text-sm text-gold-dark">{message}</p>}
      <button type="submit" disabled={pending} className={btnGold}>
        {pending && <Loader2 className="size-4 animate-spin" />}
        Change password
      </button>
    </form>
  )
}
