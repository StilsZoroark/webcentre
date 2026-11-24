# 🏭 Enterprise Exporter & Manufacturer Web Starter

A modern, production-ready **Next.js + Tailwind CSS** starter kit engineered specifically for Indian manufacturers and export houses looking to modernize their web presence.

Designed to replace sluggish, generic WordPress templates with sub-second page loads, engineering-grade specification tables, international trade compliance signals (IEC, GST, Incoterms, Port proximity), and zero-friction lead generation.

---

## ⚡ Key Highlights & Architecture

- **Smart Offering Switch (`siteConfig.offerings.mode`)**:
  - Toggle between `"products"`, `"services"`, or `"both"` in one configuration line.
  - Automatically reconfigures the navigation bar dropdowns, mobile drawer, hero call-to-actions, and footer columns.
- **Zero-JS Mobile Navigation (Progressive Enhancement)**:
  - Uses native browser HTML5 `<details>` and `<summary>` elements with Tailwind `group-open` states.
  - Opens on the **very first millisecond** of touch on mobile devices, even before JavaScript finishes hydrating or over throttled connections.
- **60fps In-Memory Product Catalog (`/products`)**:
  - Instant client-side search and category filtering with zero server round-trips.
- **Dedicated Commercial RFQ Flow (`/quote`)**:
  - Decoupled from generic corporate contact inquiries (`/contact`).
  - Collects international trade parameters: Target Incoterms (FOB, CIF, CFR, DDP), Destination Port, Unit Quantity, and Alloy Specifications.
  - Protected with a zero-CAPTCHA **Honeypot Bot Trap** (`_gotcha`) and strict server-side **Zod** schema validation.
- **Direct WhatsApp Lead Channel**:
  - Zero-JS floating contact button with phone normalization and context-aware pre-filled product inquiries.
- **Export Credibility Architecture**:
  - Dedicated pages for **Manufacturing Infrastructure (`/infrastructure`)**, **Accreditations & MTC Inspection (`/certifications`)**, and **Company Journey & Leadership (`/about`)** with GPU-accelerated scroll reveal timeline.

---

## 🚀 Quick Start

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# Install dependencies (Node 20+ required)
pnpm install
```

### 2. Configure Environment

```bash
# Create local environment file from template
cp .env.example .env.local
```

### 3. Start Development Server

```bash
# Starts Next.js listening across all network interfaces
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 The 15-Minute Client Rebranding Guide

To spin up a bespoke prototype for a new client (e.g. Brass parts manufacturer, Textile exporter, or Solar framing plant):

### Step 1: Update Company Identity & Offering Mode
Edit `src/lib/siteConfig.ts`:
- Change `companyName`, `companyShortName`, `tagline`, and `description`.
- Set `offerings.mode` to `"products"`, `"services"`, or `"both"`.
- Update contact details (`whatsapp`, `phone`, `email`, `address`, `ports`).

### Step 2: Swap the Color Palette
Edit `src/app/globals.css`:
Change the 6 brand tokens under `:root` to match the client's corporate branding:
```css
:root {
  --primary: #1e3a5f;        /* Main brand color (nav, headers, primary buttons) */
  --primary-dark: #152c4a;   /* Hover state */
  --primary-light: #e8eef4;  /* Card & badge backgrounds */
  --secondary: #d97706;      /* High-intent CTA color (accent buttons, highlights) */
  --secondary-dark: #b45309; /* Secondary hover state */
  --accent: #0d9488;         /* Supporting accents */
}
```

### Step 3: Populate Client Data Stores
All domain data is decoupled into typed, static data files under `src/data/`:
- `src/data/offeringsData.ts`: Products and services specifications, alloy grades, and packaging notes.
- `src/data/infrastructureData.ts`: Factory machinery registry (presses, CNCs, testing labs).
- `src/data/certificationsData.ts`: ISO, ASTM, EN standards, and regulatory records.
- `src/data/aboutData.ts`: Company history milestones, core values, and executive quotes.

---

## 📁 Project Directory Structure

```
src/
├── app/
│   ├── layout.tsx                     # Master Root Layout (Header + Footer + WhatsApp)
│   ├── page.tsx                       # Homepage (Hero + Certs + Offerings + WhyChooseUs)
│   ├── globals.css                    # Industrial Design Tokens (--primary, --secondary)
│   ├── products/
│   │   ├── page.tsx                   # Product Catalog Overview & Filter Controller
│   │   └── [slug]/page.tsx            # Dynamic Product Detail Controller
│   ├── services/
│   │   ├── page.tsx                   # Services & Contract Manufacturing Controller
│   │   └── [slug]/page.tsx            # Dynamic Service Detail Controller
│   ├── quote/
│   │   └── page.tsx                   # Commercial RFQ Page (Incoterms, Ports, MOQ)
│   ├── contact/
│   │   └── page.tsx                   # Corporate Headquarters Desk
│   ├── infrastructure/
│   │   └── page.tsx                   # Plant machinery, press lines & QC lab registry
│   ├── certifications/
│   │   └── page.tsx                   # ISO accreditations, ASTM/EN standards, MTC sample
│   ├── about/
│   │   └── page.tsx                   # 25-Year milestone timeline with ScrollReveal
│   └── api/
│       └── rfq/
│           └── route.ts               # POST API route with Zod validation & Honeypot filter
├── components/
│   ├── layout/
│   │   ├── Header.tsx                 # Zero-JS resilient navigation bar
│   │   └── Footer.tsx                 # 4-Column footer with IEC/GST/ISO credentials
│   ├── sections/                      # Domain presentation sections
│   │   ├── OfferingsGrid.tsx
│   │   ├── ProductCatalogFilter.tsx
│   │   ├── OfferingDetailView.tsx
│   │   ├── QuoteForm.tsx
│   │   ├── GeneralContactForm.tsx
│   │   └── WhyChooseUs.tsx
│   └── ui/                            # Reusable UI primitives
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Container.tsx
│       ├── ScrollReveal.tsx
│       ├── CopyrightYear.tsx
│       └── WhatsAppButton.tsx
├── data/                              # Repository data stores
├── lib/                               # Single source of truth config & utilities
└── types/                             # TypeScript schemas & DTO contracts
```

---

## 🛠️ Verification & Build Commands

```bash
# Run TypeScript compilation check
pnpm exec tsc --noEmit

# Run ESLint code quality scan
pnpm run lint

# Production Build
pnpm run build
```

---

## 📄 License
Private template for client deployments.
