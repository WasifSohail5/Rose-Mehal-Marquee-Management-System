import { headers } from 'next/headers'

/**
 * Reads the verified Better Auth session for server components. The dynamic
 * import keeps public pages renderable if auth is ever misconfigured.
 */
export async function getServerSession() {
  try {
    const { auth } = await import('@/lib/auth')
    return await auth.api.getSession({ headers: await headers() })
  } catch (error) {
    console.error('[auth] Unable to read session', error)
    return null
  }
}
