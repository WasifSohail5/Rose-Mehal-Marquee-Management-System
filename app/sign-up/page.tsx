import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthShell } from '@/components/auth/auth-shell'
import { AuthForm } from '@/components/auth/auth-form'
import { getServerSession } from '@/lib/session'
import { hasExplicitNextPath, safeNextPath } from '@/lib/redirect'

export const metadata: Metadata = {
  title: 'Create a guest account',
  description:
    'Create your Rose Mehal Marquee guest account to request dates and plan your celebration.',
}

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>
}) {
  const params = await searchParams
  const next = safeNextPath(params.next)
  const explicitNext = hasExplicitNextPath(params.next)
  const session = await getServerSession()
  if (session?.user) redirect(next)

  return (
    <AuthShell
      image="/media/images/entrance.jpg"
      imageAlt="Illuminated Mughal-style gateway with a red carpet at dusk"
      quote="Every celebration begins with a single date."
    >
      <AuthForm mode="sign-up" next={next} explicitNext={explicitNext} />
    </AuthShell>
  )
}
