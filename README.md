# Marché — Marketplace SPA (Next.js 14)

A production-ready marketplace frontend built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Zustand.

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, category strip, featured & recent listings |
| `/listings` | Browse page — search, filter by category, price, sort |
| `/listing/[id]` | Product detail — images, seller info, real-time chat panel |
| `/checkout` | Multi-step checkout with Stripe payment form |
| `/sell` | Create a listing form |
| `/dashboard` | Seller dashboard — stats, orders, listings, messages |

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Key features

- **Real-time chat** — `ChatPanel` simulates WebSocket messaging (replace `setTimeout` with `socket.io-client` calls to your backend)
- **Cart** — Zustand store with `addToCart`, `removeFromCart`, `cartTotal`
- **Stripe** — Checkout page has the UI wired up; swap the mock card inputs for `@stripe/react-stripe-js` `<CardElement />` and call your `/api/create-payment-intent` route
- **Auth** — Mock user in Zustand store; replace `login/logout` with NextAuth.js or your JWT flow

## Connecting real backends

### Payments (Stripe)
```ts
// app/api/create-payment-intent/route.ts
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
export async function POST(req: Request) {
  const { amount } = await req.json()
  const pi = await stripe.paymentIntents.create({ amount, currency: 'usd' })
  return Response.json({ clientSecret: pi.client_secret })
}
```

### Real-time chat (Socket.io)
```ts
// In ChatPanel.tsx, replace the setTimeout mock with:
import { io } from 'socket.io-client'
const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL!)
socket.emit('message', { listingId, text })
socket.on('message', (msg) => setMessages(m => [...m, msg]))
```

### Auth (NextAuth)
```bash
npm install next-auth
```
Then add `app/api/auth/[...nextauth]/route.ts` with your providers.

## Environment variables

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
```

## Tech stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Fonts**: Playfair Display + DM Sans (Google Fonts)
- **Icons**: Lucide React
- **Payments**: Stripe (frontend wired, backend placeholder)
- **Real-time**: Socket.io-client (mock included, ready to connect)
