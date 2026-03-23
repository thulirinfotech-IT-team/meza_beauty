# Meza Beauty Parlour — Official Website

A premium beauty salon website for **Meza Beauty Parlour**, Kalarampatti, Salem, Tamil Nadu.
Built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, and Shadcn/UI.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [Prerequisites](#prerequisites)
5. [Local Development Setup](#local-development-setup)
6. [Available Scripts](#available-scripts)
7. [Environment & Configuration](#environment--configuration)
8. [Pages & Features](#pages--features)
9. [Components Guide](#components-guide)
10. [Data Management](#data-management)
11. [Styling System](#styling-system)
12. [WhatsApp Integration](#whatsapp-integration)
13. [Deployment Guide (Vercel)](#deployment-guide-vercel)
14. [Custom Domain Setup](#custom-domain-setup)
15. [Performance & SEO](#performance--seo)
16. [Troubleshooting](#troubleshooting)

---

## Project Overview

Meza Beauty Parlour website is a fully responsive, multi-page SPA (Single Page Application) with:
- 8 fully designed pages (Home, About, Services, Offers, Courses, Gallery, Book, Contact)
- WhatsApp-based appointment booking system
- 100+ beauty services across 17 categories
- Animated UI with gold/maroon royal dark theme
- Mobile-first responsive design
- Google Maps embed for salon location

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3.1 | UI Framework |
| TypeScript | 5.8.3 | Type Safety |
| Vite | 5.4.19 | Build Tool & Dev Server |
| Tailwind CSS | 3.4.17 | Utility-first Styling |
| Framer Motion | 12.35.2 | Animations & Transitions |
| Shadcn/UI | Latest | Accessible UI Components |
| React Router DOM | 6.30.1 | Client-side Routing |
| React Hook Form | 7.61.1 | Form Handling |
| TanStack React Query | 5.83.0 | Server State Management |
| date-fns | 3.6.0 | Date Formatting |
| React Icons | 5.6.0 | Icon Library |
| Lucide React | 0.462.0 | Icon Library |

---

## Folder Structure

```
elegant-bloom-salon/
├── public/                    # Static assets served as-is
├── src/
│   ├── assets/                # Images (about-salon.png, gallery-*.jpg, etc.)
│   ├── components/
│   │   ├── ui/                # Shadcn auto-generated UI primitives
│   │   ├── BookingModal.tsx   # Appointment booking modal
│   │   ├── Footer.tsx         # Site footer
│   │   ├── Navbar.tsx         # Top navigation bar
│   │   ├── OfferPopup.tsx     # Auto-popup for weekend offers
│   │   ├── SectionWrapper.tsx # Scroll-animated section container
│   │   ├── ServiceCard.tsx    # Reusable service display card
│   │   ├── Snowfall.tsx       # Golden sparkle background animation
│   │   ├── TestimonialSlider.tsx # Infinite scrolling reviews
│   │   ├── TextType.tsx       # Typewriter animation component
│   │   └── WhatsAppChatButton.tsx # Fixed WhatsApp CTA button
│   ├── data/
│   │   └── servicesData.ts    # All 100+ services across 17 categories
│   ├── hooks/
│   │   ├── use-mobile.tsx     # Mobile breakpoint detection hook
│   │   └── use-toast.ts       # Toast notification hook
│   ├── lib/
│   │   └── utils.ts           # cn() utility for Tailwind class merging
│   ├── pages/
│   │   ├── About.tsx          # About Us page
│   │   ├── BookAppointment.tsx # Booking form page
│   │   ├── Contact.tsx        # Contact + Map page
│   │   ├── Courses.tsx        # Beauty academy courses
│   │   ├── Gallery.tsx        # Photo gallery with lightbox
│   │   ├── Home.tsx           # Landing / Home page
│   │   ├── NotFound.tsx       # 404 error page
│   │   ├── Offers.tsx         # Special offers page
│   │   └── Services.tsx       # Full services listing
│   ├── App.tsx                # Root component with routing
│   ├── App.css                # App-level styles
│   ├── index.css              # Global styles, CSS variables, animations
│   ├── main.tsx               # React DOM entry point
│   └── vite-env.d.ts          # Vite type declarations
├── index.html                 # HTML entry point with SEO meta tags
├── tailwind.config.ts         # Tailwind theme configuration
├── tsconfig.json              # TypeScript compiler options
├── vite.config.ts             # Vite build configuration
└── package.json               # Dependencies and scripts
```

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18 or higher — [Download here](https://nodejs.org/)
- **npm** v9+ (comes with Node.js) or **pnpm** / **yarn**
- **Git** — [Download here](https://git-scm.com/)
- A code editor — [VS Code recommended](https://code.visualstudio.com/)

Check your versions:
```bash
node --version    # Should be v18+
npm --version     # Should be 9+
git --version
```

---

## Local Development Setup

Follow these steps exactly to run the project locally:

### Step 1 — Clone the Repository
```bash
git clone <YOUR_GIT_REPO_URL>
cd elegant-bloom-salon
```

### Step 2 — Install Dependencies
```bash
npm install
```
This installs all packages listed in `package.json` into the `node_modules/` folder.

### Step 3 — Start the Development Server
```bash
npm run dev
```
The app will start at **http://localhost:8080**
The browser will auto-reload whenever you save a file.

### Step 4 — Open in Browser
Navigate to:
```
http://localhost:8080
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server (port 8080) |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code issues |
| `npm run test` | Run unit tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

---

## Environment & Configuration

### WhatsApp Number
The WhatsApp phone number is defined in two places:

1. **`src/pages/BookAppointment.tsx`** — line 22:
```ts
const WHATSAPP = "918754268232";
```

2. **`src/components/WhatsAppChatButton.tsx`**:
```ts
href="https://wa.me/918754268232?text=..."
```

To change the number: update both files with the new number in format `91XXXXXXXXXX` (country code + 10-digit number, no spaces or `+`).

### Salon Address (Google Maps)
In `src/pages/Contact.tsx` — the Google Maps embed:
```tsx
src="https://maps.google.com/maps?q=kalarampatti,Salem,Tamilnadu&output=embed"
```
Update the `q=` parameter to change the map location.

### Offer Popup
The popup in `src/components/OfferPopup.tsx` shows once per browser session (stored in `sessionStorage`). To reset it during development, clear sessionStorage in DevTools → Application tab.

---

## Pages & Features

### Home (`/`)
- Hero section with animated typewriter text
- Category cards grid (17 service categories)
- Statistics bar (5+ years, 20K+ clients, 50+ services)
- Scrolling services marquee
- Testimonials infinite carousel
- Newsletter CTA

### About (`/about`)
- Salon story and history
- Core values (Passion, Natural, Excellence)
- Founder profile (Janani — Founder & Master Stylist)

### Services (`/services`)
- Filter tabs for all 17 categories
- 100+ individual services listed
- "Book Now" button per category → pre-fills booking form
- WhatsApp inquiry button

### Offers (`/offers`)
- 5 special offer cards with pricing and discounts
- Weekend special banner
- Booking modal integration

### Courses (`/courses`)
- 5 beauty academy courses
- Course modules, bonuses, pricing
- WhatsApp enrollment

### Gallery (`/gallery`)
- 9 photos in responsive grid
- Click-to-expand lightbox modal

### Book Appointment (`/book`)
- Full Name + Phone Number inputs
- Category → Service cascading dropdowns (data from `servicesData.ts`)
- Date picker (past dates disabled)
- Time slot grid (9 AM – 8 PM)
- On submit: opens WhatsApp with pre-filled booking message

### Contact (`/contact`)
- Phone, Email, Address, Hours info cards
- Google Maps embed (Kalarampatti, Salem)
- Contact message form

---

## Components Guide

### Adding a New Service Category

1. Open `src/data/servicesData.ts`
2. Add a new entry to the `servicesData` array:
```ts
{
  id: "new-category",          // unique slug
  category: "New Category",    // display name
  emoji: "💅",
  services: ["Service 1", "Service 2"],
}
```
The new category will automatically appear in both the Services page tabs and the Book Appointment dropdown.

### Adding a New Page

1. Create `src/pages/NewPage.tsx`
2. Add a lazy import in `src/App.tsx`:
```tsx
const NewPage = lazy(() => import("@/pages/NewPage"));
```
3. Add the route inside `<Routes>`:
```tsx
<Route path="/new-page" element={<NewPage />} />
```
4. Add the nav link in `src/components/Navbar.tsx` → `navLinks` array:
```ts
{ to: "/new-page", label: "New Page" }
```

### Updating Testimonials

Open `src/components/TestimonialSlider.tsx` and edit the `testimonials` array.
Each entry has: `name`, `service`, `rating`, `text`, `image` (emoji or URL).

---

## Data Management

All service data is centralized in **`src/data/servicesData.ts`**.

```ts
export interface ServiceEntry {
  category: string;   // Display name shown in UI
  id: string;         // URL slug (used in ?category= query param)
  emoji: string;      // Icon shown on category card
  services: string[]; // List of individual services
}
```

The `findCategory(name)` helper does a case-insensitive lookup — used by the booking form to populate the service dropdown when navigating from the Services page.

---

## Styling System

### Color Palette (CSS Variables in `src/index.css`)

| Variable | Value | Usage |
|---|---|---|
| `--background` | `320 82% 5%` | Deep plum-black page background |
| `--foreground` | `40 75% 88%` | Cream text color |
| `--primary` | `43 62% 52%` | Gold accent color |
| `--muted` | `320 50% 12%` | Card/section backgrounds |
| `--muted-foreground` | `38 45% 60%` | Secondary text |

### Reusable CSS Classes

| Class | Description |
|---|---|
| `glass-card` | Frosted glass card with gold border |
| `btn-gold` | Filled gold gradient button |
| `btn-gold-outline` | Outlined gold button |
| `section-heading` | Large serif heading with gold gradient |
| `gold-text` | Gold gradient text effect |
| `royal-card` | Premium card with hover shadow |

### Adding Custom Animations

Animations are defined in `src/index.css` under `@layer utilities`. All sparkle/snowfall keyframes are defined there.

---

## WhatsApp Integration

The booking system uses WhatsApp's `wa.me` API — no backend required.

**URL Format:**
```
https://wa.me/918754268232?text=<URL-encoded message>
```

When a user submits the booking form, a pre-filled WhatsApp message is generated:
```
Hi Meza Beauty Parlour! 👋

I'd like to book an appointment:

👤 Name: [name]
📞 Phone: [phone]
💆 Category: [category]
✨ Service: [service]
📅 Date: [date]
🕐 Time: [time]

Please confirm my appointment. Thank you!
```

---

## Deployment Guide (Vercel)

### Step 1 — Push to GitHub
```bash
git add .
git commit -m "ready to deploy"
git push origin main
```

### Step 2 — Import to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Click **"Import Git Repository"** and select your repo
4. Vercel auto-detects Vite — no configuration needed
5. Click **"Deploy"**

### Step 3 — Build Settings (if needed)
If Vercel doesn't auto-detect:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### Step 4 — Verify Deployment
After deploy completes, visit the Vercel URL and test:
- All 8 pages load correctly
- WhatsApp button opens chat
- Booking form submits to WhatsApp
- Google Maps loads in Contact page
- Mobile menu works on small screens

### Redeploying After Changes
```bash
git add .
git commit -m "your update description"
git push origin main
```
Vercel automatically redeploys on every push to `main`.

---

## Custom Domain Setup

### On Vercel
1. Go to your project on Vercel dashboard
2. Click **Settings → Domains**
3. Enter your domain (e.g. `mezabeauty.in`)
4. Follow the DNS instructions Vercel provides
5. Add the DNS records at your domain registrar (GoDaddy, Namecheap, etc.)
6. Wait 5–30 minutes for DNS propagation

### DNS Records to Add
| Type | Name | Value |
|---|---|---|
| A | `@` | `76.76.21.21` (Vercel IP) |
| CNAME | `www` | `cname.vercel-dns.com` |

---

## Performance & SEO

### Current Optimizations
- **Code splitting**: All pages lazy-loaded via `React.lazy()` — only the current page's JS is loaded
- **Suspense fallback**: Blank background shown while page chunk loads (no flash)
- **useMemo**: Snowfall particles computed once, not on every render
- **CSS animations**: Sparkle/snowfall uses pure CSS — no JS animation loop
- **Image loading**: `loading="lazy"` on Google Maps iframe

### SEO Meta Tags (`index.html`)
```html
<title>Meza Beauty Parlour | Kalarampatti, Salem</title>
<meta name="description" content="..." />
<meta name="keywords" content="beauty parlour, Salem, ..." />
<meta property="og:title" content="..." />
```
Update these to match your exact business name and services for better Google ranking.

### Recommended Future Improvements
- Add a `favicon.ico` in `public/` folder
- Add `sitemap.xml` for Google indexing
- Add `robots.txt` in `public/`
- Compress images to WebP format using [Squoosh](https://squoosh.app/)

---

## Troubleshooting

### `npm install` fails
```bash
# Delete node_modules and lock file, then retry
rm -rf node_modules package-lock.json
npm install
```

### Port 8080 already in use
```bash
# Kill the process using port 8080
npx kill-port 8080
npm run dev
```

### WhatsApp link not opening
- Ensure the phone number has no spaces: `918754268232` ✅
- Do NOT use `+` prefix in `wa.me` URLs
- Test on a real device — some browsers block `wa.me` in previews

### Google Maps not loading
- The `maps.google.com/maps?q=` embed requires an internet connection
- If blocked, generate a proper embed code from [Google Maps](https://maps.google.com) → Share → Embed a map

### Offer popup showing repeatedly
- The popup is suppressed after first view using `sessionStorage`
- It resets when the browser tab/session closes
- To force-reset during dev: DevTools → Application → Session Storage → Clear

### Build fails on Vercel
```bash
# Run build locally first to catch errors
npm run build
```
Fix any TypeScript or import errors shown, then push again.

---

## Contact & Support

**Meza Beauty Parlour**
Kalarampatti, Salem, Tamil Nadu
Phone: +91 87542 68232
Email: mezabeautyacademy@gmail.com
Hours: Mon–Sat 9AM–8PM | Sun 10AM–6PM
