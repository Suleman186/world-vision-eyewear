# World Vision

Frontend storefront for **World Vision**, an eyewear brand in Lahore, Pakistan.
Browse frames, find the right shape for your face, try frames on with your camera, and go through a full cart-to-checkout flow.

> **Status:** frontend demo. There is no backend yet. Orders, bookings and contact messages are not sent or stored anywhere, and the cart resets on refresh.

## Features

- **Shop:** around 80 frames across men, women, kids and sunglasses, with filters, sorting and product detail pages (colours, lens options, size and fit)
- **Virtual try-on:** live camera or uploaded photo, frames are placed on your face using MediaPipe face landmarks
- **Face-shape finder:** scan your face or take a short quiz, then get frame shapes that suit you
- **Contact lenses:** colour catalogue grouped by range
- **Cart, wishlist and compare:** shared state through a React context
- **Checkout flow:** city selection and payment options (COD, card, JazzCash, Easypaisa), UI only
- **Eye test booking** and **contact** forms (UI only)
- Responsive layout, skip-to-content link, accessible form labels

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS v4 with shadcn/ui and Base UI
- MediaPipe Tasks Vision (face landmarker, runs fully in the browser)
- lucide-react icons
- Vercel Analytics (production only)

## Getting started

Requirements: Node.js 20+ and pnpm.

```bash
git clone https://github.com/faiziayesha/world-vision-eyewear.git
cd world-vision-eyewear
pnpm install
pnpm dev
```

Open http://localhost:3000

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build
```

## Environment variables (optional)

Create `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=923XXXXXXXXX
NEXT_PUBLIC_WHATSAPP_DISPLAY=03XX XXXXXXX
```

If not set, the defaults in `lib/site.ts` are used.

## Project structure

```
app/            pages (shop, product/[slug], cart, checkout, try-on, face-finder, ...)
components/     UI, store provider (cart/wishlist/compare), try-on and face-finder
lib/            products catalogue, lenses, frame shapes, face-shape logic, MediaPipe loader
public/         images and the MediaPipe model + WASM (served locally, no CDN needed)
```

Products live in `lib/products.ts`. To add or edit a frame, edit that file and drop its image in `public/images/products/`.

## Privacy

Camera frames and uploaded photos are processed in your browser by MediaPipe. Nothing is uploaded to a server.

## Roadmap

- Real order storage and a backend
- Persist cart and wishlist (localStorage or database)
- Working booking and contact forms
- Payment gateway integration

## Deploy

Import the repo on https://vercel.com/new (free Hobby plan). No extra config needed.

## Author

Ayesha Faizi
GitHub: https://github.com/faiziayesha
LinkedIn: https://www.linkedin.com/in/ayesha-faizi-624a61324
