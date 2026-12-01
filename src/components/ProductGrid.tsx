import { useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import { products as allProducts, getProductsBySlugs } from "@/data/products";
import type { Product } from "@/types";

interface ProductGridProps {
  products?: Product[];
  slugs?: string[];
  category?: string | string[];
  limit?: number;
  title?: string;
  subtitle?: string;
  kicker?: string;
  gridClassName?: string;
}

function createHeadingId(kicker?: string, title?: string) {
  const source = `${kicker ?? "produtos"}-${title ?? "selecionados"}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `product-grid-${source || "selecionados"}`;
}

export default function ProductGrid({ products: inputProducts, slugs, category, limit, title, subtitle, kicker, gridClassName }: ProductGridProps) {
  const displayProducts = useMemo(() => {
    let selectedProducts = slugs?.length ? getProductsBySlugs(slugs) : inputProducts || allProducts;
    if (category) {
      const categories = Array.isArray(category) ? category : [category];
      selectedProducts = selectedProducts.filter((product) => {
        const values = [product.category, product.mainCategory, ...(product.categories ?? [])].filter(Boolean).map(String);
        return categories.some((item) => values.includes(item));
      });
    }
    return limit && limit > 0 ? selectedProducts.slice(0, limit) : selectedProducts;
  }, [category, inputProducts, limit, slugs]);

  if (!displayProducts.length) return null;
  const headingId = title ? createHeadingId(kicker, title) : undefined;
  const gridClass = gridClassName || "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <section aria-labelledby={headingId}>
      <div className="site-container">
        {title ? (
          <header className="mb-7 max-w-2xl">
            {kicker ? <p className="eyebrow mb-3">{kicker}</p> : null}
            <h2 id={headingId} className="section-title">{title}</h2>
            {subtitle ? <p className="section-copy mt-3">{subtitle}</p> : null}
          </header>
        ) : null}
        <div className={`grid gap-3 sm:gap-5 ${gridClass}`}>
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              slug={product.slug}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              badge={product.badge}
              platform={product.platform}
              rating={product.rating}
              reviews={product.reviews}
              displayImage={product.displayImage || product.imageFile || "/placeholder.svg"}
              imageHover={product.imageHover}
              imageFile={product.imageFile}
              affiliateLink={product.affiliateLink || ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
