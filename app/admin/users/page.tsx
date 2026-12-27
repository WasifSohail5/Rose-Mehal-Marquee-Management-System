import type { Metadata } from 'next'
import { asc, ilike, or } from 'drizzle-orm'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'
import { setUserBlocked } from './actions'

export const metadata: Metadata = {
  title: 'Users — Admin',
  robots: { index: false, follow: false },
}

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const params = await searchParams
  const query = params.q?.trim() ?? ''
  const users = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      blocked: user.blocked,
      createdAt: user.createdAt,
    })
    .from(user)
    .where(
      query
        ? or(ilike(user.name, `%${query}%`), ilike(user.email, `%${query}%`))
        : undefined,
    )
    .orderBy(asc(user.name))

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-ink">Registered users</h1>
      <form className="mt-6 flex max-w-md gap-2" role="search">
        <input
          name="q"
          defaultValue={query}
          placeholder="Search name or email"
          className="h-10 flex-1 border border-border bg-background px-3 text-sm"
        />
        <button
          type="submit"
          className="h-10 border border-gold/60 bg-gold-wash px-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark"
        >
          Search
        </button>
      </form>

      <div className="mt-8 flex flex-col gap-3">
        {users.map((row) => (
          <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 border border-border bg-card p-4">
            <div>
              <p className="font-medium text-ink">{row.name}</p>
              <p className="text-sm text-muted-foreground">{row.email}</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.16em] text-gold-dark">
                {row.role} · {row.blocked ? 'Blocked' : 'Active'}
              </p>
            </div>
            <form action={setUserBlocked}>
              <input type="hidden" name="id" value={row.id} />
              <input type="hidden" name="blocked" value={row.blocked ? 'false' : 'true'} />
              <button
                type="submit"
                className="h-9 border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground hover:border-gold hover:text-gold-dark"
              >
                {row.blocked ? 'Unblock' : 'Block'}
              </button>
            </form>
          </div>
        ))}
        {users.length === 0 && (
          <p className="border border-dashed border-border p-6 text-sm text-muted-foreground">
            No users match this search.
          </p>
        )}
      </div>
    </div>
  )
}
