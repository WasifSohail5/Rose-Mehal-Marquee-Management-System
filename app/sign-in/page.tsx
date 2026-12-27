import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthShell } from '@/components/auth/auth-shell'
import { AuthForm } from '@/components/auth/auth-form'
import { getServerSession } from '@/lib/session'
import { hasExplicitNextPath, rolePostAuthPath, safeNextPath } from '@/lib/redirect'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to your Rose Mehal Marquee guest account to plan your celebration.',
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>
}) {
  const params = await searchParams
  const next = safeNextPath(params.next)
  const explicitNext = hasExplicitNextPath(params.next)
  const session = await getServerSession()
  if (session?.user) {
    const role = (session.user as { role?: string }).role
    redirect(rolePostAuthPath(explicitNext, next, role))
  }

  return (
    <AuthShell
      image="/media/images/stage-rose.jpg"
      imageAlt="Rose-draped stage with golden thrones and crystal chandeliers"
      quote="Every love story deserves a palace."
    >
      <AuthForm mode="sign-in" next={next} explicitNext={explicitNext} />
    </AuthShell>
  )
}
