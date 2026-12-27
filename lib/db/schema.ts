import { sql } from 'drizzle-orm'
import {
  boolean,
  date,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  // 'customer' (default) or 'admin' — gates /admin. Set directly in the DB
  // for the first admin account; see README for the one-line SQL command.
  role: text('role').notNull().default('customer'),
  blocked: boolean('blocked').notNull().default(false),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt', { withTimezone: true }).notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt', { withTimezone: true }),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt', { withTimezone: true }),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt', { withTimezone: true }).notNull(),
  createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow(),
})

// --- App tables ------------------------------------------------------------

export const bookingRequests = pgTable(
  'booking_requests',
  {
    id: serial('id').primaryKey(),
    userId: text('userId').notNull(),
    eventType: text('eventType').notNull(),
    eventDate: date('eventDate').notNull(),
    guests: integer('guests').notNull(),
    phone: text('phone').notNull(),
    notes: text('notes'),
    // pending -> confirmed -> completed, or cancelled at any point before completion
    status: text('status').notNull().default('pending'),
    // Set by admin when a theme/menu is agreed; left null until then — never fabricated.
    decorationThemeId: integer('decorationThemeId').references(() => decorationThemes.id),
    estimatedTotal: numeric('estimatedTotal', { precision: 10, scale: 2 }),
    advancePercent: integer('advancePercent'),
    createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    // One eventDate can only ever have one non-cancelled booking — the brief's
    // double-booking rule, enforced at the database level, not just in the UI.
    uniqueIndex('booking_requests_event_date_active_idx')
      .on(table.eventDate)
      .where(sql`${table.status} <> 'cancelled'`),
  ],
)

// --- Food menu (admin-managed; no prices are seeded — admin enters real ones) ---
export const foodItems = pgTable('food_items', {
  id: serial('id').primaryKey(),
  category: text('category').notNull(), // e.g. 'Qorma & Karahi'
  name: text('name').notNull(),
  description: text('description'),
  pricePerHead: numeric('pricePerHead', { precision: 10, scale: 2 }), // null until admin sets it
  imageUrl: text('imageUrl'),
  isAvailable: boolean('isAvailable').notNull().default(true),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
})

// --- Decoration themes (admin-managed; no prices seeded) ---
export const decorationThemes = pgTable('decoration_themes', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(), // e.g. 'Rose & Gold', 'Marigold Mehndi'
  description: text('description'),
  price: numeric('price', { precision: 10, scale: 2 }), // flat package price, set by admin
  imageUrl: text('imageUrl'),
  isAvailable: boolean('isAvailable').notNull().default(true),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
})

// Selected food items per booking (many-to-many with a head-count snapshot)
export const bookingFoodSelections = pgTable('booking_food_selections', {
  id: serial('id').primaryKey(),
  bookingId: integer('bookingId')
    .notNull()
    .references(() => bookingRequests.id, { onDelete: 'cascade' }),
  foodItemId: integer('foodItemId')
    .notNull()
    .references(() => foodItems.id),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
})

// --- Payments: structured per the brief (advance / balance, gateway-ready) but
// left INACTIVE for now at the user's instruction — no gateway is wired yet.
// Rows are only ever created once a real gateway (JazzCash/EasyPaisa or Stripe)
// is connected; the table exists now so that step is additive, not a rewrite.
export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  bookingId: integer('bookingId')
    .notNull()
    .references(() => bookingRequests.id, { onDelete: 'cascade' }),
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  kind: text('kind').notNull(), // 'advance' | 'balance'
  gateway: text('gateway'), // 'jazzcash' | 'easypaisa' | 'stripe' | null (manual/bank transfer)
  gatewayReference: text('gatewayReference'),
  status: text('status').notNull().default('pending'), // pending | paid | failed
  paidAt: timestamp('paidAt', { withTimezone: true }),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
})

// --- Notifications (admin + customer facing) ---
export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  bookingId: integer('bookingId').references(() => bookingRequests.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  body: text('body'),
  isRead: boolean('isRead').notNull().default(false),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
})
