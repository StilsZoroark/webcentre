// =============================================================================
// PRODUCT CATALOG FILTER (Client-Side Interactive Search & Filter Component)
// =============================================================================
// JAVA SPRING ANALOGY:
// In a traditional Spring MVC app, filtering products usually meant:
//   1. Submitting an HTML form: GET /products?category=extrusions&search=6063
//   2. Spring controller invokes:
//      productRepository.findByCategoryAndAlloyLike(category, alloy)
//   3. Server re-renders the entire Thymeleaf/JSP view and reloads the browser.
//
// In Next.js with React:
//   - The entire product catalog dataset is transferred to the browser once.
//   - Filtering happens 100% in-memory using JavaScript Array.prototype.filter().
//   - Zero network latency, instant 60fps search results on screen, no page reload!
//   - Perfect for client video walkthroughs to demonstrate responsiveness.
// =============================================================================

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { OfferingDetail } from "@/types/offering";

interface ProductCatalogFilterProps {
  products: OfferingDetail[];
}

export function ProductCatalogFilter({ products }: ProductCatalogFilterProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Extract unique categories for filter pills
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  // In-memory filter pipeline (Analogous to Java Stream .filter().collect())
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // 1. Category match
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      // 2. Search query match across title, summary, alloys, and applications
      const query = searchTerm.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesQuery =
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.alloyGrades.some((alloy) => alloy.toLowerCase().includes(query)) ||
        item.applications.some((app) => app.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, searchTerm]);

  return (
    <div>
      {/* ---- SEARCH & FILTER CONTROL BAR ---- */}
      <div className="rounded-xl border border-foreground/10 bg-surface p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-foreground/40">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by alloy (6063, ADC12), standard (ASTM, EN), or application..."
              className="w-full rounded-lg border border-foreground/20 bg-background py-2.5 pl-10 pr-10 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-foreground/40 hover:text-foreground"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Result Count Badge */}
          <div className="text-xs font-semibold text-foreground/60 whitespace-nowrap">
            Showing <span className="font-bold text-primary">{filteredProducts.length}</span> of {products.length} Products
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-foreground/10">
          <span className="text-xs font-medium text-foreground/50 self-center mr-1">
            Category:
          </span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-primary text-white shadow-sm"
                    : "bg-foreground/5 text-foreground/70 hover:bg-foreground/10 hover:text-foreground"
                }`}
              >
                {cat === "all" ? "All Products" : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---- PRODUCT GRID LISTING ---- */}
      <div className="mt-8">
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-foreground/20 p-12 text-center">
            <p className="text-base font-semibold text-foreground">
              No products found matching &ldquo;{searchTerm}&rdquo;
            </p>
            <p className="mt-1 text-sm text-foreground/60">
              Try searching for common alloy grades like &ldquo;6063&rdquo;, &ldquo;6082&rdquo;, or &ldquo;ADC12&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="mt-4 text-xs font-bold text-primary hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProducts.map((product) => (
              <Card
                key={product.slug}
                hover
                className="group flex flex-col justify-between overflow-hidden border-foreground/10 bg-surface transition-shadow"
              >
                {product.imageUrl && (
                  <div className="relative h-52 w-full overflow-hidden bg-foreground/5 border-b border-foreground/10">
                    <Image
                      src={product.imageUrl}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  {/* Category & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="rounded-full bg-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-secondary-dark">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors">
                    <Link href={`/products/${product.slug}`}>
                      {product.title}
                    </Link>
                  </h3>

                  {/* Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-foreground/75 line-clamp-3">
                    {product.summary}
                  </p>

                  {/* Alloy Chips */}
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-foreground/60">
                      Certified Alloy Grades:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {product.alloyGrades.map((alloy) => (
                        <span
                          key={alloy}
                          className="rounded bg-primary/5 border border-primary/15 px-2 py-0.5 text-xs font-medium text-primary"
                        >
                          {alloy}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Export Specs Snapshot */}
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-foreground/10 pt-4 text-xs">
                    <div>
                      <span className="text-foreground/50">Export MOQ:</span>
                      <p className="font-semibold text-foreground truncate">{product.moq}</p>
                    </div>
                    <div>
                      <span className="text-foreground/50">Lead Time:</span>
                      <p className="font-semibold text-foreground truncate">{product.leadTime}</p>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 bg-foreground/[0.02] px-6 py-4 sm:px-8">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    View Technical Specifications &rarr;
                  </Link>

                  <Button
                    href={`/quote?product=${encodeURIComponent(product.title)}`}
                    variant="primary"
                    size="sm"
                  >
                    Request RFQ
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
