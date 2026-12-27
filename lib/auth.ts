import { betterAuth, APIError } from 'better-auth'
import { createAuthMiddleware } from 'better-auth/api'
import { pool } from '@/lib/db'

export const auth = betterAuth({
  database: pool,
  secret: process.env.BETTER_AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    process.env.APP_BASE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.V0_RUNTIME_URL),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    sendResetPassword: async ({ user, url }) => {
      if (process.env.RESEND_API_KEY) {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || 'Rose Mehal Marquee <no-reply@rosemehal.example>',
            to: [user.email],
            subject: 'Reset your Rose Mehal Marquee password',
            html: `<p>Reset your password using this link:</p><p><a href="${url}">Reset password</a></p><p>This link expires soon.</p>`,
          }),
        })
        if (!response.ok) {
          const detail = await response.text()
          console.error('[password-reset] Resend failed', response.status, detail)
          throw new Error('Password reset email could not be sent.')
        }
        return
      }

      console.log(`[password-reset] Reset link for ${user.email}: ${url}`)
    },
  },
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'customer',
        input: false, // never settable from the sign-up form — admin only, set directly in the DB
      },
      blocked: {
        type: 'boolean',
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },
  hooks: {
    before: [
      {
        matcher: (ctx) => ctx.path === '/sign-in/email',
        handler: createAuthMiddleware(async (ctx) => {
          const email =
            typeof ctx.body?.email === 'string' ? ctx.body.email.trim().toLowerCase() : ''
          if (!email) return

          const result = await pool.query(
            'select "blocked" from "user" where lower(email) = $1 limit 1',
            [email],
          )
          if (result.rows[0]?.blocked) {
            throw new APIError('FORBIDDEN', {
              message: 'This account has been blocked. Please contact Rose Mehal Marquee.',
              code: 'ACCOUNT_BLOCKED',
            })
          }
        }),
      },
    ],
  },
  trustedOrigins: [
    ...(process.env.NODE_ENV === 'development'
      ? [
          'http://localhost:3000',
          ...(process.env.V0_RUNTIME_URL ? [process.env.V0_RUNTIME_URL] : []),
          ...(process.env.V0_DEV_APP_URL ? [process.env.V0_DEV_APP_URL] : []),
          ...(process.env.V0_BUILD_URL ? [process.env.V0_BUILD_URL] : []),
          ...(process.env.V0_SANDBOX_URL ? [process.env.V0_SANDBOX_URL] : []),
        ]
      : []),
    ...(process.env.NODE_ENV === 'production'
      ? [
          ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
          ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
            : []),
        ]
      : []),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  ...(process.env.NODE_ENV === 'development'
    ? {
        advanced: {
          // The v0 preview renders inside a cross-site iframe, so the session
          // cookie must be SameSite=None; Secure to survive the next request.
          defaultCookieAttributes: {
            sameSite: 'none' as const,
            secure: true,
          },
        },
      }
    : {}),
})
