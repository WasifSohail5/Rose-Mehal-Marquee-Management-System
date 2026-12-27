'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { btnGold, fieldClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

type AuthFormProps = {
  mode: 'sign-in' | 'sign-up'
  next?: string
  explicitNext?: boolean
}

const labelClass = 'text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink'

export function AuthForm({
  mode,
  next = '/account',
  explicitNext = false,
}: AuthFormProps) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const isSignUp = mode === 'sign-up'
  const passwordsDiffer = isSignUp && attempted && confirmPassword !== password

  const switchHref =
    (isSignUp ? '/sign-in' : '/sign-up') +
    (next && next !== '/account' ? `?next=${encodeURIComponent(next)}` : '')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAttempted(true)
    setError(null)

    if (isSignUp && password !== confirmPassword) {
      setError('Those passwords don’t match. Please check and try again.')
      return
    }

    setSubmitting(true)

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password })

      if (result.error) {
        const message =
          'message' in result.error && typeof result.error.message === 'string'
            ? result.error.message
            : ''
        setError(
          isSignUp
            ? 'We couldn’t create that account. Check your details, or sign in if you already have one.'
            : message.toLowerCase().includes('blocked')
              ? 'This account has been blocked. Please contact Rose Mehal Marquee.'
              : 'That email and password combination didn’t work. Please try again.',
        )
        setSubmitting(false)
        return
      }

      if (isSignUp) {
        router.replace(next)
      } else {
        const sessionResult = await authClient.getSession()
        const role = (
          sessionResult.data?.user as
            | { role?: string }
            | undefined
        )?.role
        const destination =
          explicitNext ? next : role === 'admin' ? '/admin' : '/account'
        router.replace(destination)
      }
      router.refresh()
    } catch {
      setError('Something went wrong on our side. Please try again in a moment.')
      setSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <p className="eyebrow text-gold-dark">{isSignUp ? 'Guest Account' : 'Welcome Back'}</p>
      <h1 className="mt-3 text-balance font-serif text-4xl font-light leading-[1.05] text-ink sm:text-5xl">
        {isSignUp ? (
          <>
            Begin your <span className="gold-foil-deep italic">celebration</span>.
          </>
        ) : (
          <>
            Welcome back to <span className="gold-foil-deep italic">the mehal</span>.
          </>
        )}
      </h1>
      <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
        {isSignUp
          ? 'Create an account to request dates, share your event details and keep every plan in one place.'
          : 'Sign in to check your date requests and plan your next celebration with us.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        {isSignUp && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="name" className={labelClass}>
              Full name
            </Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Ayesha Khan"
              className={fieldClass}
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className={labelClass}>
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className={labelClass}>
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={cn(fieldClass, 'pr-12')}
              aria-describedby={isSignUp ? 'password-hint' : undefined}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-taupe transition-colors hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {isSignUp && (
            <p id="password-hint" className="text-xs text-muted-foreground">
              Use 8 or more characters.
            </p>
          )}
        </div>

        {isSignUp && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="confirm-password" className={labelClass}>
              Confirm password
            </Label>
            <Input
              id="confirm-password"
              name="confirm-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              aria-invalid={passwordsDiffer || undefined}
              aria-describedby={passwordsDiffer ? 'confirm-password-error' : undefined}
              className={fieldClass}
            />
            {passwordsDiffer && (
              <p id="confirm-password-error" className="text-xs font-medium text-destructive">
                The two passwords don’t match yet.
              </p>
            )}
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm leading-relaxed text-destructive"
          >
            {error}
          </p>
        )}

        <button type="submit" disabled={submitting} className={cn(btnGold, 'mt-2 w-full')}>
          {submitting ? (
            <>
              <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
              Please wait…
            </>
          ) : (
            <>
              {isSignUp ? 'Create account' : 'Sign in'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {!isSignUp && (
        <p className="mt-4 text-right text-sm">
          <Link
            href="/forgot-password"
            className="font-semibold text-red-deep underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </p>
      )}

      <p className="mt-6 text-sm text-muted-foreground">
        {isSignUp ? 'Already have an account? ' : 'New to Rose Mehal? '}
        <Link
          href={switchHref}
          className="font-semibold text-red-deep underline-offset-4 hover:text-gold-dark hover:underline focus-visible:underline"
        >
          {isSignUp ? 'Sign in' : 'Create a guest account'}
        </Link>
      </p>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground/80">
        Your details are only used to manage your bookings with Rose Mehal Marquee.
      </p>
    </div>
  )
}
