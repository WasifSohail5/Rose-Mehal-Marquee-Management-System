'use client'

import { useState, type ReactNode } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { cn } from '@/lib/utils'

export function AdminShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="min-h-svh bg-[#f7f3ea]">
      <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} />
      <main
        className={cn(
          'min-h-svh px-5 py-7 transition-[margin] duration-300 sm:px-8 lg:px-10 lg:py-9 xl:px-12',
          collapsed ? 'lg:ml-20' : 'lg:ml-64',
        )}
      >
        <div className="mx-auto max-w-[94rem]">{children}</div>
      </main>
    </div>
  )
}
