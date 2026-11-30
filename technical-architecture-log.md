# 📚 Technical Architecture Log & Code Record

This document serves as our persistent engineering ledger for the **Webcentre** starter template. It records the architectural patterns, data flow, domain models, and their direct mappings to Java / Spring Boot enterprise standards.

---

## 🏛️ System Architecture Overview

```
                      [ Client Browser / HTTP Request ]
                                     │
                                     ▼
                [ Next.js App Router (Controller Layer) ]
                   src/app/products/[slug]/page.tsx
                   (Equivalent to @RestController / @Controller)
                                     │
                    ┌────────────────┴────────────────┐
                    ▼                                 ▼
         [ Domain Data Layer ]              [ UI Presentation Layer ]
      src/data/offeringsData.ts         src/components/sections/OfferingDetailView.tsx
      (Spring @Repository / DTO)           (Thymeleaf / JSP View Template)
                    │                                 │
                    ▼                                 ▼
      src/types/offering.ts              src/components/ui/Card.tsx
       (Domain Record / Entity)               (Generic UI Primitives)
```

---

## ☕ Java / Spring Boot vs. Next.js Architectural Mapping

### 1. Dynamic Route Resolution
- **Java (Spring Boot)**:
  ```java
  @Controller
  @RequestMapping("/products")
  public class ProductController {
      @Autowired
      private OfferingRepository repository;

      @GetMapping("/{slug}")
      public String getProduct(@PathVariable("slug") String slug, Model model) {
          OfferingDetail item = repository.findBySlug(slug)
              .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
          model.addAttribute("item", item);
          return "product-detail";
      }
  }
  ```
- **Next.js (App Router)**:
  File path: `src/app/products/[slug]/page.tsx`
  ```tsx
  export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = getOfferingBySlug(slug);
    if (!item) notFound();
    return <OfferingDetailView item={item} parentPath="/products" parentLabel="Products" />;
  }
  ```

### 2. Ahead-of-Time (AOT) Static Generation
- **Java**: Web servers typically evaluate database queries dynamically per request (or use Redis cache).
- **Next.js**: Uses `generateStaticParams()` to compile all `/products/extrusions`, `/products/castings`, etc., into pre-built static HTML at build time. When deployed to Cloudflare, requests are served from edge memory in under 10ms with zero database load.

### 3. Dynamic Head/SEO Metadata
- **Java**: Handled via custom interceptors or Thymeleaf `<head th:replace="...">` tags.
- **Next.js**: `generateMetadata({ params })` returns a typed `Metadata` object that injects `<title>` and `<meta name="description">` before the HTML stream leaves the server.

---

## 🗃️ Active Domain Entities (DTO Records)

### `OfferingDetail` (`src/types/offering.ts`)
```typescript
export type TechnicalSpec = {
  parameter: string; // e.g. "Alloy Series", "Wall Thickness"
  value: string;     // e.g. "6063-T6", "0.8 mm - 25 mm"
  standard?: string; // e.g. "ASTM B221", "DIN 17615"
};

export type OfferingDetail = {
  slug: string;              // Primary Key
  title: string;
  category: string;
  summary: string;
  badge?: string;
  specifications: TechnicalSpec[];
  alloyGrades: string[];
  applications: string[];
  moq: string;               // Minimum Order Quantity
  leadTime: string;
  exportPackaging: string;
  certifications: string[];
};
```

---

## 📁 Project Directory Structure (As of Increment 9)

```
src/
├── app/
│   ├── layout.tsx                     # Master Root Layout (Header + Footer + WhatsApp)
│   ├── page.tsx                       # Homepage (Hero + Certs + Offerings + WhyChooseUs)
│   ├── globals.css                    # Industrial Design Tokens (--primary, --secondary)
│   ├── quote/
│   │   └── page.tsx                   # Dedicated Commercial RFQ Page (Incoterms, Ports, MOQ)
│   ├── contact/
│   │   └── page.tsx                   # Corporate Headquarters Desk (Phone directory, Transit)
│   ├── infrastructure/
│   │   └── page.tsx                   # Plant machinery, QC lab & audit protocol page
│   ├── certifications/
│   │   └── page.tsx                   # ISO accreditations, ASTM/EN standards, MTC sample
│   ├── api/
│   │   └── rfq/
│   │       └── route.ts               # POST @RestController API for RFQ processing
│   ├── products/
│   │   ├── page.tsx                   # Product Catalog Overview & Filter Controller
│   │   └── [slug]/
│   │       └── page.tsx               # Product Detail Controller (@PathVariable("slug"))
│   └── services/
│       ├── page.tsx                   # Services & Job-Work Capabilities Controller
│       └── [slug]/
│           └── page.tsx               # Services Detail Controller (@PathVariable("slug"))
├── components/
│   ├── layout/
│   │   ├── Header.tsx                 # Navigation with interactive dropdowns & mobile drawer
│   │   └── Footer.tsx                 # 4-Column footer with IEC/GST/ISO credentials
│   ├── sections/
│   │   ├── OfferingsGrid.tsx          # Dynamic catalog grid (Products vs Services)
│   │   ├── ProductCatalogFilter.tsx   # In-memory reactive search & category filter (60fps)
│   │   ├── WhyChooseUs.tsx            # 4 Trust Pillars (Lab, Plant, Packaging, Standards)
│   │   ├── OfferingDetailView.tsx     # Reusable detail view (Specs table, MOQ, WhatsApp)
│   │   ├── QuoteForm.tsx              # Interactive B2B Quotation Form with Zod validation
│   │   └── GeneralContactForm.tsx     # Lightweight Corporate Desk form
│   └── ui/
│       ├── Button.tsx                 # Button primitive with variants
│       ├── Container.tsx              # Constrained responsive wrapper
│       ├── Card.tsx                   # Composable card primitive (Title, Desc, Footer)
│       ├── CopyrightYear.tsx          # SSR-safe client-time hydration component
│       └── WhatsAppButton.tsx         # Zero-JS floating WhatsApp inquiry widget
├── data/
│   ├── offeringsData.ts               # Domain repository data store (Extrusions, Castings...)
│   ├── infrastructureData.ts          # Plant machinery, press lines & QC lab registry
│   └── certificationsData.ts          # ISO, ASTM, RoHS, REACH & DGFT regulatory records
├── lib/
│   ├── siteConfig.ts                  # Centralized business configuration (Single Source of Truth)
│   ├── nav.ts                         # Dynamic navigation factory builder
│   └── utils.ts                       # Utility functions (cn class combiner)
└── types/
    ├── site.ts                        # Master site configuration interfaces
    ├── offering.ts                    # Technical domain models and specification types
    ├── rfq.ts                         # Zod schema & validated QuoteRequestDto types
    ├── infrastructure.ts              # Plant machinery and testing lab schemas
    ├── certification.ts               # Accreditation standards and regulatory schemas
    └── about.ts                       # Company milestones, leadership and values schemas
```

---

## 🛡️ RFQ (Request for Quotation) Pipeline & Security

### Validation & DTO Pattern
- **Java Spring Equivalent**: `@Valid @RequestBody QuoteRequestDto dto, BindingResult result`
- **Next.js Implementation**: `QuoteFormSchema.safeParse(body)` via **Zod**.
  - Runs in the user's browser before network dispatch for instant feedback.
  - Runs on the server in `src/app/api/rfq/route.ts` to prevent bypass attacks.

### Anti-Spam Architecture (The Honeypot Pattern)
- Avoids intrusive CAPTCHAs that reduce foreign buyer conversion rates.
- Uses a hidden input `_gotcha`. Legitimate human users never see or fill this.
- If filled by automated web scrapers, the API route silently drops the submission with a fake 200 OK.

---

## 🏛️ Increment 10: About Us Page & IntersectionObserver Scroll Physics

### 1. The Scroll Animation Architecture (`ScrollReveal.tsx`)
- **Java / Reactive Stream Analogy**: The **Observer Pattern** (`java.util.Observer` / Project Reactor `Flux.subscribe()`).
  - Traditional JavaScript implementations attached scroll listeners to the `window.onscroll` event. This is analogous to a tight blocking `while(true)` polling loop in Java that burns CPU cycles and causes frame drops (jank).
  - Modern Next.js implementation uses the browser's native **`IntersectionObserver` API**. The browser's C++ rendering engine manages viewport intersection off the main JavaScript thread, emitting an event only when the element crosses the defined threshold (`threshold: 0.15`).
- **Decorator / Wrapper Pattern**:
  - `ScrollReveal` acts as an `@Around` aspect or Decorator wrapper:
    ```tsx
    <ScrollReveal direction="left" delayMs={150}>
      <Card>...</Card>
    </ScrollReveal>
    ```
  - It wraps standard server-rendered DOM elements with dynamic client-side intersection detection and hardware-accelerated CSS transforms (`translate-y-8`, `translate-x-12`, `opacity-100`) without bundling bulky 50kB+ third-party animation libraries (like Framer Motion).

### 2. About Us Domain Architecture
- **Domain Contract (`src/types/about.ts`)**: Defines strongly typed contracts for `MilestoneItem`, `LeadershipProfile`, `CompanyValue`, and `MarketDestination`.
- **Data Repository (`src/data/aboutData.ts`)**: Single source of truth for the company's 25-year narrative, primary ingot guarantees (Hindalco/Nalco), NABL metallurgical credentials, and export corridor definitions.
- **Controller View (`src/app/about/page.tsx`)**:
  - **Milestone Timeline**: Alternating left-to-right slide-in physics (`direction={idx % 2 === 0 ? "left" : "right"}`).
  - **Metallurgical Creed Grid**: Highlights primary virgin raw material sourcing and third-party audit readiness (SGS, TUV, BV).
  - **Leadership Quotes**: Executive governance declarations directly addressing international buyer concerns (tolerance consistency, 3.1 MTC integrity).
  - **Global Export Corridors**: Direct container dispatches from Mundra & JNPT ports to Europe, North America, and Middle East.

---

## 🚀 Increment 11: Catalog Overview Engines & Client Demo Readiness

### 1. The In-Memory Streaming Filter (`ProductCatalogFilter.tsx`)
- **Java Spring Equivalent**: In traditional Spring MVC, catalog filtering involves an HTTP GET round-trip to the controller (`/products?category=extrusions&alloy=6063`), executing a database query via JPA Specification, and re-rendering a Thymeleaf/JSP template.
- **Next.js Implementation**:
  - The server builds static HTML containing all product records.
  - The client component `<ProductCatalogFilter />` receives the dataset as props and executes in-memory filtering via JavaScript:
    ```ts
    products.filter(item => matchesCategory && matchesQuery);
    ```
  - **Performance**: Runs at **60fps with zero network requests**, giving instantaneous UI feedback when typing search queries on video demos.

### 2. Services & Contract Manufacturing Index (`/services`)
- Dedicated controller `src/app/services/page.tsx` for contract manufacturing, 5-axis CNC machining, tolling, and surface treatment.
- Explicitly features tolerances (up to ±0.005mm), QUALICOAT anodizing standards, and Zeiss 3D CMM metrology inspection protocols.

### 3. Route Integrity & Zero-404 Guarantee
- All navbar dropdowns, breadcrumbs, and detail CTAs have been verified via automated HTTP probing (`Invoke-WebRequest`).
- **All 10 primary routes return `200 OK`**:
  - `/`, `/about`, `/products`, `/products/extrusions`, `/services`, `/services/cnc-machining`, `/infrastructure`, `/certifications`, `/contact`, `/quote`.

---

## 📱 Increment 12: Mobile Touch Hardening & Navigation Drawer Architecture

### 1. The Mobile Tap & Touch Event Pattern
- **The Mobile WebKit / Blink Issue**: On physical touch devices (iOS Safari, Android Chrome), tapping an element triggers a multi-phase touch lifecycle (`touchstart` &rarr; `touchend` &rarr; synthetic `click`). Three critical bugs frequently break mobile navigation:
  1. **SVG Pointer Interception**: Tapping an inline `<svg>` or `<path>` targets the `SVGPathElement`. In mobile browsers, if the SVG doesn't specify `pointer-events-none`, touch events fail to bubble up cleanly as a synthesized `click` to the parent `<button>`.
  2. **Double-Tap Delay**: Mobile browsers wait 300ms to see if a tap is a double-tap zoom unless `touch-manipulation` is enabled in CSS.
  3. **Button Type Fallback**: Without `type="button"`, mobile browsers sometimes default buttons to submit behavior or drop touch gestures.
- **Java / Android Analogy**: Similar to calling `view.setClickable(true)` and consuming touch events with an `OnClickListener` vs letting the inner drawable absorb touch coordinates.

### 2. Implementation Fixes in `Header.tsx`
- **Explicit Touch Target**: Increased button hit target to `h-11 w-11` (44x44px Apple/Android Human Interface Guideline minimum).
- **`pointer-events-none` on SVGs**: Ensures all touch events register directly on the parent `<button>`.
- **`touch-manipulation`**: Strips the 300ms tap delay for instant tactile feedback.
- **Functional State Updater**: Used `setMobileMenuOpen((prev) => !prev)` to prevent stale closure race conditions.
- **Scrollable Viewport Constraints**: Added `max-h-[calc(100vh-4.5rem)] overflow-y-auto` so users on small mobile screens can scroll through all categories down to the "Get an Export Quote" CTA.

---

## ⚡ Increment 13: Progressive Enhancement & Zero-JS Resilient Navigation

### 1. The React Hydration Gap Problem
- **The Issue**: In traditional React SPAs and SSR frameworks, navigation drawers depend strictly on `useState(false)`. If a mobile device connects over a slow cellular network or an internet tunnel, the server-rendered HTML arrives immediately, but the client JavaScript bundles (React runtime, DOM reconciler, Turbopack chunks) can take several seconds to download and hydrate.
- **The Symptom**: During this "hydration gap", the user taps the hamburger button and experiences **zero reaction** because event listeners (`onClick`) do not exist in the DOM yet.

### 2. The Native HTML5 `<details>` & `<summary>` Solution
- **Zero-JS Interactivity**: Re-architected mobile navigation using native browser `<details>` and `<summary>`.
- **C++ Engine Native Execution**: Toggling happens at the browser engine level natively with **zero milliseconds of latency** and **zero dependency on JavaScript execution**.
- **Tailwind `group-open` Coordination**:
  - Hamburger icon uses `group-open:hidden`.
  - Close "X" icon uses `hidden group-open:block`.
  - Dropdown panel uses `fixed inset-x-0 top-16` with frosted glass backdrop blur.
- **Result**: The mobile menu opens **on the very first tap**, even before JavaScript finishes loading or if tunnel connections throttle WebSockets.

---

## 🏭 Increment 14: Bespoke Client Transformation — Metalloys Recycling Limited (MRL)

### 1. The Spring Boot Profile / Config Multi-Tenancy Analogy
- In Spring Boot, running a multi-tenant enterprise application or white-labeling software for different clients is achieved via **Spring Profiles** (`application-mrl.yml` vs `application-default.yml`) and domain entity factories.
- In our Next.js architecture, the exact same principle was executed:
  1. `src/lib/siteConfig.ts` was transformed with MRL's real corporate data: CIN `U15205MH1987PLC043227`, MSME `MH19B0011632`, 1987 founding heritage, Andheri East HQ, Saravali MIDC yard, and 55 km proximity to Nhava Sheva (JNPT).
  2. The **Smart Offering Switch** was set to `"both"`:
     - **Primary (`/products`)**: Ingot & Alloy Supply Catalog (Copper wire bars, CB491K brass, ZAMAK 3/5 zinc, ADC12 aluminium).
     - **Secondary (`/services`)**: Scrap Procurement & Import Portal (ISRI Zorba, Taint/Tabor, shredded stainless steel, Berry/Honey copper).
  3. Design Tokens in `src/app/globals.css` were updated to MRL's molten metal palette (`--primary: #c83200`, `--secondary: #fe4000`, `--accent: #2563eb`).
  4. Repository Data Stores in `src/data/` were populated with engineering specifications (ISRI scrap codes, ASTM B115 / ASTM B240 standards, OES spectrometer assay tolerances).

### 2. Client Modernization Impact (2015 W3layouts vs 2026 Next.js)
- **Typo Elimination**: Corrected MRL's search engine `<title>` tag from the previous misspelled `"Metalloysreycling"`.
- **Zero-JS Mobile Drawer**: Replaced broken mobile jQuery collapse with native HTML5 `<details>` / `<summary>`.
- **Dual Commercial RFQ**: Replaced obsolete text CAPTCHA with Zod-validated RFQ with unit quantity and Incoterm selectors (CIF/FOB Nhava Sheva).
- **Green Metallurgy Decarbonization**: Structured the corporate narrative around circular economy and Scope 3 carbon savings (95% energy reduction vs virgin ore mining).
- **Route Health**: All 10 routes compiled with 0 errors and verified returning `200 OK`.

---

## 🎨 Increment 15: Cinematic Hero Engineering, Frosted Glass Compositing & Motion Dynamics

### 1. Static Radial Hearth Bloom & Seamless Melt Transition (`HeroBackgroundEffect.tsx`)
- **GPU Shader / Gradient Layering**: Built an elliptical radial gradient (`radial-gradient(ellipse 80% 65% at 50% 25%, #ff5e1a 0%, #c83200 45%, #2b0700 90%)`) layered with a static hearth bloom and a subtle 10% blueprint micro-grid.
- **Zero Jitter / Static Optimization**: Replaced active keyframe animations with a static composite to preserve 60fps scrolling and avoid visual fatigue.
- **Seamless Gradient Dissolve**: Integrated a 160px vertical fade (`bg-gradient-to-b from-transparent via-background/60 to-background`) at the bottom of the hero, eliminating harsh dividing borders and allowing the warm bloom to seamlessly melt into the dark background below.

### 2. GPU-Composited Frosted Glass Header (`Header.tsx`)
- **Compositor Acceleration**: Styled the sticky navigation bar and all dropdown menus with `bg-neutral-950/75 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20`.
- **Zero Reflow Penalty**: The blur filter runs strictly on the GPU compositor thread without triggering layout reflows or repaints on page scroll.
- **Orange Hover Feedback**: Added `hover:text-primary hover:bg-white/10 transition-colors` across all navigation links, dropdown panels, and mobile drawer items.

### 3. Tactile Burnt Orange CTA Engine (`Button.tsx`)
- **Color Temperature Harmonization**: Formulated a rich burnt orange gradient (`from-[#a12a00] via-[#851e00] to-[#611200]`) with top specular rim highlights (`border border-white/25`) and deep drop shadows (`shadow-xl shadow-black/40`), ensuring clear contrast against the warm hero background.
- **Physical Click Feel**: Added active state compression (`active:scale-[0.98] active:translate-y-0.5 transition-transform duration-75`) simulating a physical mechanical push switch.

### 4. Viewport-Triggered Counter Engine (`AnimatedCounter.tsx`)
- **IntersectionObserver Driven**: Triggers only when scrolled into the browser viewport (`threshold: 0.2`).
- **Smooth Deceleration**: Driven by a 60fps `requestAnimationFrame` ease-out cubic curve with `tabular-nums` formatting to eliminate horizontal character jitter.

### 5. Genuine Product Metallurgy Photography
- Integrated high-resolution photography into `public/images/products/`:
  - `copper-alloys.jpg`: Stamped *FINE COPPER .999* wire bars.
  - `brass-ingots.jpg`: Notched casting ingots with hallmark *"M"*.
  - `zinc-alloys.jpg`: Continuous-cast ZAMAK interlocking ingots.
  - `aluminium-alloys.jpg`: Stacked ADC12 warehouse bundle.

---

## 🔒 Increment 16: Privacy Sanitization & Regulatory ID Masking for Walkthrough Video

### 1. The Precautionary Data Masking Pattern
- **Motivation**: When recording pitch videos or public walkthroughs, displaying actual business registration numbers (Corporate Identity Number [CIN], MSME Udyam Registration, Import Export Code [IEC], and GSTIN) can inadvertently risk external perception of identifier infringement, even when IDs are legally public registry entries.
- **Java / Spring Analogy**: Equivalent to setting sensitive production credentials or compliance keys to `null` or injecting mock profiles (`@Profile("demo")`) in Spring application properties so production telemetry IDs are suppressed from outward-facing REST DTOs and view models.

### 2. Implementation Across Config and Domain Layer
- **`src/lib/siteConfig.ts`**:
  - Neatly commented out `cinNumber`, `msmeUan`, `iecCode`, and `gstNumber` while preserving active contact channels (official Andheri HQ & Saravali yard addresses, switchboard telephone numbers, and corporate email desks).
  - Sanitized specific certificate numbers from the `certifications` array (e.g., ISO cert `VPQS/91/023` and Udyam `MH19B0011632`).
- **Conditional Rendering Protection**:
  - `src/components/layout/Footer.tsx`: Wrapped bottom credential container in `(siteConfig.cinNumber || siteConfig.msmeUan || siteConfig.iecCode || siteConfig.gstNumber) && (...)` to eliminate empty flex nodes.
  - `src/app/quote/page.tsx`: Wrapped the "Export Registrations & Credentials" card conditionally to prevent orphan layout borders when credentials are in demo mode.
  - `src/data/certificationsData.ts` and `src/data/aboutData.ts`: Sanitized specific audit certificate IDs to generalized credential text.
- **Verification Guarantee**:
  - `tsc --noEmit`: 0 TypeScript errors.
  - `eslint .`: 0 errors, 0 warnings.
  - HTTP `200 OK` on all primary endpoints.

---

## ⚡ Increment 17: Multi-Tenant Client Profile Engine & Spring Boot Strategy Pattern

### 1. The Spring Boot `@Profile` Multi-Tenancy Architecture
- **Concept**: In enterprise Java Spring Boot applications, multi-tenant white-labeling or client customization is handled via `@Profile("clientA")` or tenant resolution strategies.
- **Next.js Implementation**:
  - Built `src/config/profiles/` containing isolated client configurations:
    - `metalloys.ts`: Preserves the complete MRL profile (Molten copper theme, ISRI scrap & secondary alloys, Mumbai HQ & Saravali yard).
    - `apexPrecision.ts`: Flagship general outreach showcase (Sapphire electric blue theme, 5-axis CNC machining, AS9100 aerospace & IATF automotive credentials, Zeiss 3D CMM metrology).
    - `template.ts`: Standard 5-minute starter template for onboarding new client prospects.
  - `src/lib/siteConfig.ts` functions as a single-line master profile switcher:
    ```ts
    export const ACTIVE_PROFILE: ProfileKey = "apex"; // or "metalloys"
    export const siteConfig: SiteConfig = PROFILES[ACTIVE_PROFILE];
    ```

### 2. Multi-Catalog Repository Layer (`src/data/offeringsData.ts`)
- Configured dynamic offering slug resolution supporting both MRL metallurgical products (`copper-alloys`, `brass-ingots`, `zorba-scrap`) and Apex precision engineering components (`cnc-machining`, `precision-castings`, `aerospace-extrusions`, `cmm-metrology`).
- All dynamic routes (`/products/[slug]`, `/services/[slug]`) compile ahead-of-time with zero 404s.

### 3. Profile-Aware Dynamic Narrative (`src/data/aboutData.ts`)
- Dynamically resolves corporate milestones, founders, and core values based on the active profile, ensuring `/about` is customized without code duplication.



