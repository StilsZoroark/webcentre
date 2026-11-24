// =============================================================================
// PRODUCTS CATALOG OVERVIEW CONTROLLER (Server Component)
// =============================================================================
// JAVA SPRING ANALOGY:
// In Spring Boot, this is your Catalog Controller:
//
//   @Controller
//   @RequestMapping("/products")
//   public class ProductCatalogController {
//       @Autowired
//       private OfferingService offeringService;
//
//       @GetMapping
//       public String getCatalog(Model model) {
//           List<OfferingDetail> products = offeringService.findAllProducts();
//           model.addAttribute("products", products);
//           return "products/index";
//       }
//   }
//
// In Next.js App Router:
//   - This is a React Server Component (RSC).
//   - It runs on the server at build time to produce fast, static HTML for Google.
//   - It passes the static product list into the interactive client component
//     <ProductCatalogFilter /> for instant browser search and filtering.
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ProductCatalogFilter } from "@/components/sections/ProductCatalogFilter";
import { offeringsData } from "@/data/offeringsData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Non-Ferrous Alloys & Ingots Catalog | Copper, Brass, Zinc & Aluminium",
  description:
    "Explore MRL's secondary refined non-ferrous ingots: high-conductivity copper wire bars, CB491K brass ingots, ZAMAK 3/5 zinc die-casting alloys, and ADC12 aluminium ingots. ISO 9001:2015 certified.",
};

export default function ProductsPage() {
  // Dynamically pull primary product slugs from siteConfig
  const productKeys = siteConfig.offerings.primary.categories.map((c) => c.slug);
  const products = productKeys
    .map((key) => offeringsData[key])
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="py-12 lg:py-16">
      <Container>
        {/* ---- 1. HERO HEADER ---- */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Alloy Manufacturing Catalog
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Secondary Refined Non-Ferrous Alloys & Ingot Solutions
          </h1>

          <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
            Manufactured from segregated high-grade secondary raw materials and verified via in-house German Optical Emission
            Spectrometers (OES). Every melt batch complies with strict ASTM, EN, and IS chemical composition norms.
          </p>

          {/* Export Assurance Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-foreground/70">
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> 100% OES Spectrometer Batch Assayed
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> ISO 9001:2015 Certified (VPQS/91/023)
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> Direct 55 km Transit to Nhava Sheva (JNPT)
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-secondary font-bold">✓</span> ISPM-15 Strapped Ocean Palletization
            </div>
          </div>
        </div>

        {/* ---- 2. INTERACTIVE SEARCH & CATALOG GRID ---- */}
        <div className="mt-12">
          <ProductCatalogFilter products={products} />
        </div>

        {/* ---- 3. CUSTOM ALLOY SPECIFICATION CALLOUT ---- */}
        <div className="mt-20 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary via-primary-dark to-primary p-8 text-white sm:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90">
                Custom Melt Engineering
              </span>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Need Customized Chemical Chemistry or Specific Master Alloys?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                Our metallurgical foundry engineers custom master alloys, deoxidizing cones, and low-lead brass
                compositions tailored precisely to your foundry furnace specs.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-110 transition-all text-center"
              >
                Request Ingot Quotation
              </Link>
              <Link
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%2C%20I%20am%20inquiring%20about%20MRL%20alloy%20and%20ingot%20pricing.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors text-center"
              >
                Instant WhatsApp Inquiry &rarr;
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
