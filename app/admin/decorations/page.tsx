import type { Metadata } from 'next'
import { asc } from 'drizzle-orm'
import { db } from '@/lib/db'
import { decorationThemes } from '@/lib/db/schema'
import { createDecorationTheme, updateDecorationTheme, deleteDecorationTheme } from './actions'

export const metadata: Metadata = {
  title: 'Decoration Themes — Admin',
  robots: { index: false, follow: false },
}

export default async function AdminDecorationsPage() {
  const themes = await db.select().from(decorationThemes).orderBy(asc(decorationThemes.name))

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-ink">Decoration themes</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Add each stage/décor package (e.g. &ldquo;Rose &amp; Gold&rdquo;, &ldquo;Marigold
        Mehndi&rdquo;) with its real flat price — nothing is pre-filled.
      </p>

      <form
        action={createDecorationTheme}
        className="mt-8 grid gap-3 border border-gold/45 bg-gold-wash/55 p-5 sm:grid-cols-3"
      >
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Theme name
          <input
            name="name"
            required
            placeholder="Rose & Gold"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Package price (PKR)
          <input
            name="price"
            type="number"
            step="0.01"
            min="0"
            placeholder="e.g. 120000"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Description (optional)
          <input
            name="description"
            placeholder="Rose-draped stage, crystal chandeliers, red carpet"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Image URL (optional)
          <input
            name="imageUrl"
            type="url"
            placeholder="/media/images/stage-rose.jpg"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <button
          type="submit"
          className="h-10 self-end border border-gold/60 bg-gold-wash px-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark hover:bg-gold/25 sm:col-span-3 sm:w-fit"
        >
          Add theme
        </button>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {themes.length === 0 ? (
          <p className="border border-dashed border-border p-6 text-sm text-muted-foreground sm:col-span-3">
            No decoration themes added yet — use the form above.
          </p>
        ) : (
          themes.map((theme) => (
            <div key={theme.id} className="border border-border bg-card p-5">
              <p className="font-serif text-xl text-ink">{theme.name}</p>
              {theme.description && (
                <p className="mt-1 text-xs text-muted-foreground">{theme.description}</p>
              )}
              <form action={updateDecorationTheme} className="mt-4 flex flex-col gap-2">
                <input type="hidden" name="id" value={theme.id} />
                <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                  Image URL
                  <input
                    type="text"
                    name="imageUrl"
                    defaultValue={theme.imageUrl ?? ''}
                    placeholder="/media/images/stage-rose.jpg"
                    className="h-9 border border-border bg-background px-3 text-sm"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                  Price (PKR)
                  <input
                    type="number"
                    name="price"
                    step="0.01"
                    min="0"
                    defaultValue={theme.price ?? ''}
                    className="h-9 border border-border bg-background px-3 text-sm"
                  />
                </label>
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input type="checkbox" name="isAvailable" defaultChecked={theme.isAvailable} className="size-4" />
                  Available
                </label>
                <div className="mt-1 flex gap-2">
                  <button
                    type="submit"
                    className="h-8 flex-1 border border-border text-xs uppercase tracking-wide text-muted-foreground hover:border-gold hover:text-gold-dark"
                  >
                    Save
                  </button>
                </div>
              </form>
              <form action={deleteDecorationTheme} className="mt-2">
                <input type="hidden" name="id" value={theme.id} />
                <button
                  type="submit"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-red-deep hover:text-red"
                >
                  Delete
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
