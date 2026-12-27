import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForDb = globalThis as unknown as { __roseMehalPool?: Pool }

export const pool =
  globalForDb.__roseMehalPool ?? new Pool({ connectionString: process.env.DATABASE_URL })

if (process.env.NODE_ENV !== 'production') {
  globalForDb.__roseMehalPool = pool
}

export const db = drizzle(pool, { schema })
