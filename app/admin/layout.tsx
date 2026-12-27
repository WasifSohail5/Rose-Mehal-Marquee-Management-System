import type { ReactNode } from 'react'
import { requireAdmin } from '@/lib/admin'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

// Every /admin page reads the live session and live booking/pricing data —
// never statically cache or prerender this section.
export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin()

  return (
    <div className="min-h-svh bg-[#f7f3ea]">
      <AdminSidebar />
      <main className="min-h-svh px-5 py-7 sm:px-8 lg:ml-72 lg:px-10 lg:py-9 xl:px-12">
        <div className="mx-auto max-w-[94rem]">{children}</div>
      </main>
    </div>
  )
}
