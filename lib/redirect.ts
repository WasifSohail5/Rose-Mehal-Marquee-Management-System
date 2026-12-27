/** Allows only same-site relative paths, never protocol-relative or external URLs. */
export function safeNextPath(value: string | string[] | undefined): string {
  const next = Array.isArray(value) ? value[0] : value
  if (!next) return '/account'
  if (!/^\/(?!\/)[A-Za-z0-9\-._~/?=&%]*$/.test(next)) return '/account'
  if (next.startsWith('/sign-in') || next.startsWith('/sign-up')) return '/account'
  return next
}
