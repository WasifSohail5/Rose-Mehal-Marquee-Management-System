import type { ReactNode } from 'react'
import { requireAdmin } from '@/lib/admin'
import { AdminShell } from '@/components/admin/admin-shell'

// Every /admin page reads the live session and live booking/pricing data —
// never statically cache or prerender this section.
export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin()

  return (
    <AdminShell>{children}</AdminShell>
  )
}
