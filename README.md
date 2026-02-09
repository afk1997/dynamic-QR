# Dynamic QR — Smart QR Code Generator

A full-stack dynamic QR code generator with scan analytics, built with Next.js, Supabase, and shadcn/ui.

## Features

- **Dynamic QR Codes** — Change the destination URL anytime without reprinting
- **Scan Analytics** — Track device types, locations, and trends with charts
- **Custom Colors** — Brand your QR codes with custom foreground/background colors
- **High-Res Downloads** — Download in PNG and SVG at 1024x1024 resolution
- **Auth** — Email/password and Google OAuth via Supabase Auth
- **Row Level Security** — Users only see their own data

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Database**: PostgreSQL via Supabase
- **Auth**: Supabase Auth
- **Styling**: Tailwind CSS + shadcn/ui
- **Charts**: Recharts
- **QR Generation**: `qrcode` npm package
- **Language**: TypeScript

## Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In the SQL Editor, run the migration file at `supabase/migrations/001_init.sql`
3. (Optional) To enable Google OAuth, go to **Authentication > Providers > Google** and configure your OAuth credentials

### 2. Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

Fill in:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard > Settings > API > Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard > Settings > API > anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard > Settings > API > service_role key |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` for local dev |

### 3. Install and Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── page.tsx                          # Landing page
│   ├── login/page.tsx                    # Login
│   ├── signup/page.tsx                   # Signup
│   ├── auth/callback/route.ts            # OAuth callback
│   ├── dashboard/
│   │   ├── page.tsx                      # QR code list
│   │   ├── create/page.tsx               # Create new QR code
│   │   └── qr/[id]/
│   │       ├── page.tsx                  # Edit QR code
│   │       └── analytics/page.tsx        # Scan analytics
│   └── q/[slug]/route.ts                # Public redirect endpoint
├── components/
│   ├── ui/                              # shadcn/ui components
│   ├── navbar.tsx
│   ├── qr-code-card.tsx
│   ├── qr-code-form.tsx
│   ├── qr-code-preview.tsx
│   └── delete-modal.tsx
└── lib/
    ├── supabase/
    │   ├── client.ts                    # Browser Supabase client
    │   ├── server.ts                    # Server Supabase client
    │   └── middleware.ts                # Auth middleware helper
    ├── qr.ts                            # QR generation utilities
    ├── types.ts                         # TypeScript types
    └── utils.ts                         # Utility functions
```

## How It Works

1. **Users sign up/login** via email or Google OAuth
2. **Create a QR code** with a destination URL, label, and custom colors
3. A random 8-character slug is generated (e.g., `aB3kZ9xP`)
4. The QR code encodes `{APP_URL}/q/{slug}`
5. When someone **scans the QR code**, they hit `/q/{slug}`:
   - The server looks up the slug and redirects (302) to the destination URL
   - In the background, a scan event is logged with device info and geolocation
6. **Analytics** show scan trends, device breakdown, and top locations
