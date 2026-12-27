import type { Metadata } from 'next'
import { asc } from 'drizzle-orm'
import { db } from '@/lib/db'
import { foodItems } from '@/lib/db/schema'
import { menu } from '@/lib/site'
import { createFoodItem, updateFoodItem, deleteFoodItem } from './actions'

export const metadata: Metadata = {
  title: 'Food Menu — Admin',
  robots: { index: false, follow: false },
}

export default async function AdminFoodPage() {
  const items = await db.select().from(foodItems).orderBy(asc(foodItems.category), asc(foodItems.name))

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-ink">Food menu & pricing</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        No prices are pre-filled — enter the real per-head price for each dish here before it
        shows a price on the public menu. The categories below match the dawat already described
        on the site (
        {menu.map((c) => c.label).join(', ')}
        ); add each dish once with its real price.
      </p>

      <form
        action={createFoodItem}
        className="mt-8 grid gap-3 border border-gold/45 bg-gold-wash/55 p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="flex flex-col gap-1 text-xs text-muted-foreground sm:col-span-1">
          Category
          <input
            name="category"
            required
            list="food-categories"
            placeholder="Qorma & Karahi"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
          <datalist id="food-categories">
            {menu.map((c) => (
              <option key={c.id} value={c.label} />
            ))}
          </datalist>
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground sm:col-span-1">
          Dish name
          <input
            name="name"
            required
            placeholder="Chicken Qorma"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground sm:col-span-1">
          Price per head (PKR)
          <input
            name="pricePerHead"
            type="number"
            step="0.01"
            min="0"
            placeholder="e.g. 450"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground sm:col-span-2 lg:col-span-1">
          Description (optional)
          <input
            name="description"
            placeholder="Browned onion, yoghurt, garam masala"
            className="h-10 border border-border bg-background px-3 text-sm"
          />
        </label>
        <button
          type="submit"
          className="h-10 self-end border border-gold/60 bg-gold-wash px-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark hover:bg-gold/25 sm:col-span-2 lg:col-span-1"
        >
          Add dish
        </button>
      </form>

      <div className="mt-8 overflow-x-auto border border-border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-gold-wash text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Dish</th>
              <th className="px-4 py-3">Price / head</th>
              <th className="px-4 py-3">Available</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">
                  No dishes added yet — use the form above.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">{item.category}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{item.name}</p>
                    {item.description && (
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {item.pricePerHead ? (
                      `Rs. ${Number(item.pricePerHead).toLocaleString('en-PK')}`
                    ) : (
                      <span className="text-muted-foreground">Not set</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <form action={updateFoodItem} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={item.id} />
                      <input
                        type="number"
                        name="pricePerHead"
                        step="0.01"
                        min="0"
                        defaultValue={item.pricePerHead ?? ''}
                        className="h-8 w-24 border border-border bg-background px-2 text-sm"
                      />
                      <input
                        type="checkbox"
                        name="isAvailable"
                        defaultChecked={item.isAvailable}
                        className="size-4"
                      />
                      <button
                        type="submit"
                        className="h-8 border border-border px-2 text-xs uppercase tracking-wide text-muted-foreground hover:border-gold hover:text-gold-dark"
                      >
                        Save
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3">
                    <form action={deleteFoodItem}>
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-red-deep hover:text-red"
                      >
                        Delete
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
