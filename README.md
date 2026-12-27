<div align="center">

<img src="./public/icon.svg" alt="Rose Mehal Marquee emblem" width="84" height="84" />

# Rose Mehal Marquee Management System

**Marriage banquet and event management website**

Gujar Khan · Punjab, Pakistan

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql)
![Drizzle](https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=for-the-badge)
![Better Auth](https://img.shields.io/badge/Better_Auth-1.7-9e0c16?style=for-the-badge)

</div>

## Overview

Rose Mehal Marquee is a full-stack Next.js application for showcasing the marquee and managing customer booking requests.

The system includes:

- Public venue website
- Better Auth email/password authentication
- Customer booking requests
- Admin-managed food menu and decoration themes
- Server-calculated booking estimates
- Customer cancellation and notifications
- Role-based customer/admin redirects
- Block/unblock user management
- Password change and password reset
- Admin reports
- Collapsible gold/red/white admin sidebar

> The venue name is consistently written as **Rose Mehal Marquee**.

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19, Tailwind CSS v4, shadcn/ui patterns |
| Authentication | Better Auth 1.7 |
| Database | PostgreSQL on Neon |
| ORM | Drizzle ORM |
| Icons | Lucide React |
| Fonts | Cormorant Garamond and Manrope |

## Core Features

### Public Website

- Cinematic venue hero
- Celebration and gallery sections
- Live food menu items and prices
- Public decoration themes
- Location and contact information
- Responsive metallic gold/red/ivory design

### Customer Account

- View and submit booking requests
- Select a live decoration theme
- Multi-select live food menu items
- Live client estimate preview
- Server-side final estimate calculation
- View estimated total and selected services
- Cancel pending or confirmed bookings
- Receive in-app notifications
- Change password
- Request password reset by email

### Admin Dashboard

- Metallic gold collapsible sidebar
- Mobile sidebar drawer
- Booking status management
- Decoration and food menu management
- Customer user search
- Block/unblock user accounts
- Booking, revenue and service-usage reports
- Live dashboard statistics

### Authentication and Redirects

New sign-ups receive the `customer` role.

After sign-in:

- Explicit `?next=` URL is preserved for either role
- Admin with no explicit target redirects to `/admin`
- Customer with no explicit target redirects to `/account`
- An authenticated customer/admin revisiting `/sign-in` is redirected by role

## Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Public venue website |
| `/sign-in` | Public | Sign in |
| `/sign-up` | Public | Create customer account |
| `/forgot-password` | Public | Request reset link |
| `/reset-password` | Public | Set a new password using reset token |
| `/account` | Authenticated | Customer dashboard and bookings |
| `/admin` | Admin | Dashboard overview |
| `/admin/bookings` | Admin | Manage booking requests |
| `/admin/food` | Admin | Manage food items and prices |
| `/admin/decorations` | Admin | Manage decoration themes |
| `/admin/users` | Admin | Search and block/unblock users |
| `/admin/reports` | Admin | Booking, revenue and usage reports |
| `/api/auth/[...all]` | Public API | Better Auth endpoints |

## Database Setup

The schema is in [`lib/db/schema.ts`](lib/db/schema.ts).

Main application tables:

- `user`
- `session`
- `account`
- `verification`
- `booking_requests`
- `food_items`
- `decoration_themes`
- `booking_food_selections`
- `notifications`
- `payments` — inactive and should not be modified as part of booking work

Push schema changes to Neon:

```powershell
npm run db:push
```

Open Drizzle Studio:

```powershell
npm run db:studio
```

## Environment Variables

Create `.env.local` or configure matching variables in your hosting provider.

```env
# PostgreSQL / Neon
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=verify-full&pgbouncer=true"
DIRECT_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=verify-full"

# Better Auth
BETTER_AUTH_SECRET="generate-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
APP_BASE_URL="http://localhost:3000"

# Password reset email through Resend
RESEND_API_KEY="re_your_resend_api_key"
EMAIL_FROM="Rose Mehal Marquee <no-reply@your-domain.com>"
```

Optional fallback values:

```env
SMTP_HOST=""
SMTP_PORT="587"
SMTP_USER=""
SMTP_PASS=""
```

If `RESEND_API_KEY` is not set, password-reset links are written to the server console for local development. Configure Resend before production password reset testing.

Never commit real database credentials, auth secrets or API keys.

## Installation

```powershell
npm install
npm run db:push
npm run dev
```

Open:

- Website: `http://localhost:3000`
- Sign in: `http://localhost:3000/sign-in`
- Customer account: `http://localhost:3000/account`
- Admin dashboard: `http://localhost:3000/admin`

## Creating the First Admin

Sign up normally, then run this once in the Neon SQL editor:

```sql
UPDATE "user"
SET role = 'admin'
WHERE email = 'admin@example.com';
```

The admin must sign out and sign in again if an existing session was created before the role update.

## Scripts

```powershell
npm run dev        # Start Next.js development server
npm run build      # Create a production build
npm run start      # Start the production server
npm run db:push    # Push the Drizzle schema
npm run db:studio  # Open Drizzle Studio
```

## Design System

The central theme variables are in [`app/globals.css`](app/globals.css).

Main colors:

- Gold: `#d4a029`
- Bright gold: `#fff6c9`
- Burnished gold: `#8a5f0c`
- Royal red: `#9e0c16`
- Ivory: `#faf5eb`
- Ink: `#2a1713`

Important reusable utilities:

- `gold-metallic-header`
- `gold-metallic`
- `gold-metallic-soft`
- `gold-surface`
- `gold-shimmer`
- `gold-foil`
- `gold-foil-deep`
- `rose-foil`

These utilities provide the metallic gold, red and ivory visual language used across the public and admin interfaces.

## Booking Rules

- Event dates are checked from tomorrow onward
- Guest count must be between 50 and 1,500
- Food prices are loaded from the database
- Decoration prices are loaded from the database
- Booking estimates are recalculated on the server
- Client-sent totals are never trusted
- Cancelling a pending or confirmed booking releases the date
- The database prevents duplicate active bookings for the same date

## Notifications

Admin booking status changes and customer cancellations create entries in the `notifications` table.

Logged-in users see unread notifications through the notification bell. Opening the bell marks notifications as read.

## Reports

The reports module supports date ranges and these report types:

- Booking status report
- Estimated revenue report
- Food and decoration service usage report

The reports use live database aggregates and show both a table and a simple chart.

## Payments

The `payments` table remains inactive. Do not add payment processing, payment status changes or gateway behavior in unrelated work.

## Project Structure

```text
app/
  account/               Customer dashboard and booking actions
  admin/                 Admin dashboard, booking, food, decor, users and reports
  api/auth/[...all]/     Better Auth route handler
  forgot-password/       Password reset request
  reset-password/        Password reset form
  sign-in/               Sign-in page
  sign-up/               Customer registration
  page.tsx               Public website
components/
  account/               Customer UI components
  admin/                 Admin shell and collapsible sidebar
  auth/                  Authentication UI
  ui/                    Shared UI primitives
lib/
  auth.ts                Better Auth server configuration
  auth-client.ts         Better Auth browser client
  admin.ts               Admin role guard
  session.ts             Server session helper
  redirect.ts            Safe and role-aware redirects
  db/schema.ts           Drizzle database schema
public/                  Images, logos and venue media
```

## Troubleshooting

### Better Auth Hook Error

Better Auth 1.7 expects the top-level hook handler to be a middleware function.

The configuration in [`lib/auth.ts`](lib/auth.ts) uses:

```ts
hooks: {
  before: createAuthMiddleware(...)
}
```

Do not change it to an array of `{ matcher, handler }` entries unless the installed Better Auth API is upgraded and explicitly supports that shape.

### Missing Database Column

After pulling or deploying schema changes, run:

```powershell
npm run db:push
```

This is required for fields such as `user.blocked`.

### Password Reset Emails

For production password reset:

1. Set `RESEND_API_KEY`
2. Set `EMAIL_FROM` to an address from a verified sender/domain
3. Set `BETTER_AUTH_URL` or `APP_BASE_URL` to the production origin

### Development Server

After changing authentication or layout code, restart the dev server:

```powershell
Ctrl+C
npm run dev
```

## Venue Contact

**Rose Mehal Marquee**  
Gujar Khan, Punjab, Pakistan

- Phone: `+92 331 5926965`
- Email: `rosemehalmarquee@gmail.com`
- WhatsApp: `https://wa.me/923315926965`
