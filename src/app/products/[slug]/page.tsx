// =============================================================================
// DYNAMIC ROUTE CONTROLLER: /products/[slug]
// =============================================================================
// JAVA SPRING MVC ANALOGY:
// In Spring Boot, this file is your @Controller:
//
//   @Controller
//   @RequestMapping("/products")
//   public class ProductDetailController {
//
//       @Autowired
//       private OfferingRepository offeringRepository;
//
//       @GetMapping("/{slug}")
//       public String showProduct(@PathVariable("slug") String slug, Model model) {
//           OfferingDetail item = offeringRepository.findBySlug(slug)
//               .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
//
//           model.addAttribute("item", item);
//           return "product-detail"; // routes to template
//       }
//   }
//
// In Next.js:
// 1. The folder name `[slug]` acts as the `@PathVariable("slug")`.
// 2. `generateStaticParams()` tells Next.js to pre-compile every product page
//    into static HTML at build time for instant CDN loading.
// 3. `generateMetadata()` dynamically populates Google SEO meta tags per product!
// =============================================================================

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOfferingBySlug, getAllOfferingSlugs } from "@/data/offeringsData";
import { OfferingDetailView } from "@/components/sections/OfferingDetailView";

type PageProps = {
  // In Next.js 15+ / 16, `params` is a Promise that must be awaited
  params: Promise<{ slug: string }>;
};

/**
 * STATIC ROUTE GENERATOR:
 * Pre-computes all available product URLs for the static Cloudflare/CDN build.
 */
export async function generateStaticParams() {
  const slugs = getAllOfferingSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * DYNAMIC SEO METADATA:
 * Generates specific <title> and <meta description> for Google B2B indexing.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getOfferingBySlug(slug);

  if (!item) {
    return { title: "Product Not Found" };
  }

  return {
    title: item.title,
    description: item.summary,
  };
}

/**
 * CONTROLLER ACTION METHOD:
 * Handles incoming requests to /products/{slug}.
 */
export default async function ProductDetailPage({ params }: PageProps) {
  // Extract path variable: like @PathVariable("slug") in Spring
  const { slug } = await params;

  // Retrieve domain data from repository: like repository.findBySlug(slug)
  const item = getOfferingBySlug(slug);

  // If slug doesn't exist, trigger 404 (like Optional.orElseThrow(NotFoundException))
  if (!item) {
    notFound();
  }

  // Render the view template with data
  return (
    <OfferingDetailView
      item={item}
      parentPath="/products"
      parentLabel="Products"
    />
  );
}
