# SINOSTYLE Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

Required variables:
- `STRIPE_SECRET_KEY` - Stripe secret key (server-side only)
- `STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `NEXT_PUBLIC_SITE_URL` - Your production URL

### 2. Database

For production, consider migrating from SQLite to PostgreSQL:

```bash
# Update prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

# Set DATABASE_URL in Vercel
postgresql://user:password@host:5432/sinostyle
```

### 3. Build Test

```bash
npm run build
npm run typecheck
```

## Vercel Deployment

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

### Option 2: Git Integration

1. Push to GitHub/GitLab
2. Import project in Vercel dashboard
3. Configure environment variables
4. Deploy

### Environment Variables in Vercel

Set in Project Settings → Environment Variables:

| Name | Value | Notes |
|------|-------|-------|
| STRIPE_SECRET_KEY | sk_live_... | Server-side only |
| STRIPE_PUBLISHABLE_KEY | pk_live_... | Public |
| STRIPE_WEBHOOK_SECRET | whsec_... | Server-side only |
| NEXT_PUBLIC_SITE_URL | https://sinostyle.com | Your domain |
| DATABASE_URL | postgresql://... | If using Postgres |

## Post-Deployment

### 1. Stripe Webhook

Set webhook URL in Stripe Dashboard:
```
https://your-domain.com/api/webhooks/stripe
```

Events to listen:
- `checkout.session.completed`
- `payment_intent.succeeded`
- `payment_intent.payment_failed`

### 2. SSL Certificate

Vercel provides SSL automatically. Enable "Force HTTPS" in project settings.

### 3. CORS Configuration

Update `NEXT_PUBLIC_SITE_URL` in production to match your domain.

## Production Database (Optional)

For production scale, migrate to PostgreSQL:

```bash
# 1. Update schema
npx prisma migrate dev --name init

# 2. Update db.ts to use PostgreSQL adapter
```

## Monitoring

- Vercel Analytics dashboard
- Stripe Dashboard for payments
- Server logs via `vercel logs`