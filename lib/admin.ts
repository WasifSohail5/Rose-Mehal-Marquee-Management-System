import { redirect } from 'next/navigation'
import { getServerSession } from '@/lib/session'

/**
 * Gate for every /admin page. Redirects anonymous visitors to sign-in and
 * non-admin members back to their own account — never shows the dashboard
 * to a plain customer account.
 *
 * To make the first admin account: sign up normally, then run this once
 * against your database (see README):
 *   UPDATE "user" SET role = 'admin' WHERE email = 'you@example.com';
 */
export async function requireAdmin() {
  const session = await getServerSession()
  if (!session?.user) redirect('/sign-in?next=/admin')

  const role = (session.user as { role?: string }).role ?? 'customer'
  if (role !== 'admin') redirect('/account')

  return session
}
