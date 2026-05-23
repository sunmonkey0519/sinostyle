# SINOSTYLE Pre-Launch Checklist

## Technical Verification

### Build & Deploy
- [ ] `npm run build` succeeds
- [ ] `npm run typecheck` passes with no errors
- [ ] Vercel deployment successful
- [ ] SSL certificate active (https://)

### Environment Variables
- [ ] `STRIPE_SECRET_KEY` set in production
- [ ] `STRIPE_PUBLISHABLE_KEY` set in production
- [ ] `STRIPE_WEBHOOK_SECRET` set in production
- [ ] `NEXT_PUBLIC_SITE_URL` points to production domain

### Stripe Integration
- [ ] Stripe webhook configured at `/api/webhooks/stripe`
- [ ] Webhook events: `checkout.session.completed`
- [ ] Test payment flow completes successfully
- [ ] Test mode disabled / Live mode enabled

### Pages & Routes
- [ ] Homepage loads correctly
- [ ] Collections page displays products
- [ ] Product detail page with size/color selectors works
- [ ] Cart (MiniCart) functions correctly
- [ ] Checkout page loads with form
- [ ] Stripe Checkout redirect works
- [ ] Success page displays after payment
- [ ] Mobile navigation works

### SEO & Meta
- [ ] Default metadata configured
- [ ] `metadataBase` set in root layout
- [ ] Open Graph images ready
- [ ] sitemap.xml generated (future)
- [ ] robots.txt configured (future)

### Performance
- [ ] Lighthouse score > 80 (Performance)
- [ ] Images optimized
- [ ] No console errors
- [ ] Fonts load correctly

### Security
- [ ] No exposed API keys in client bundle
- [ ] Stripe secret key server-side only
- [ ] HTTPS enforced
- [ ] Security headers in vercel.json

## Content

### Required Pages
- [ ] Homepage with brand messaging
- [ ] Latin collection page
- [ ] Ballroom collection page
- [ ] Custom design page
- [ ] About page
- [ ] Contact/Support page

### Product Content
- [ ] Product images (high quality, multiple angles)
- [ ] Product descriptions
- [ ] Size chart
- [ ] Color options
- [ ] Price display
- [ ] Care instructions

### Legal
- [ ] Privacy Policy page
- [ ] Terms of Service page
- [ ] Shipping policy page
- [ ] Return policy page

## Business Setup

### Payment
- [ ] Stripe account verified
- [ ] Bank account linked for payouts
- [ ] Payment methods configured

### Shipping
- [ ] Shipping zones configured
- [ ] Shipping rates set
- [ ] Estimated delivery times displayed

### Customer Support
- [ ] Support email configured
- [ ] Response time expectations set

## Marketing

### Social Media
- [ ] Instagram account linked
- [ ] TikTok account linked
- [ ] YouTube account linked
- [ ] Social links in footer work

### Analytics
- [ ] Google Analytics configured
- [ ] Conversion tracking setup
- [ ] Stripe analytics dashboard

## Pre-Launch Review

### Final Testing
- [ ] Full purchase flow tested (real card in test mode)
- [ ] Mobile responsive on iOS Safari
- [ ] Mobile responsive on Android Chrome
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Email notifications work

### Go-Live
- [ ] DNS configured
- [ ] Domain pointing to Vercel
- [ ] Remove test data
- [ ] Enable production mode
- [ ] Announce launch

---

## Post-Launch Monitoring

- [ ] Monitor Stripe Dashboard for issues
- [ ] Check Vercel analytics for traffic
- [ ] Set up error reporting (Sentry)
- [ ] Monitor server errors