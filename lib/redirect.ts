/** Allows only same-site relative paths, never protocol-relative or external URLs. */
export function safeNextPath(value: string | string[] | undefined): string {
  const next = Array.isArray(value) ? value[0] : value
  if (!next) return '/account'
  if (!/^\/(?!\/)[A-Za-z0-9\-._~/?=&%]*$/.test(next)) return '/account'
  if (next.startsWith('/sign-in') || next.startsWith('/sign-up')) return '/account'
  return next
}

export function hasExplicitNextPath(value: string | string[] | undefined): boolean {
  const next = Array.isArray(value) ? value[0] : value
  return Boolean(next && safeNextPath(next) === next)
}

export function rolePostAuthPath(
  explicitNext: boolean,
  next: string,
  role: string | undefined,
): string {
  if (explicitNext) return next
  return role === 'admin' ? '/admin' : '/account'
}
