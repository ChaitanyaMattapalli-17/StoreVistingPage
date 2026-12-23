import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";

export function FeaturedProducts() {
  const navigate = useNavigate();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  if (featured.length === 0) return null;

  return (
    <section aria-labelledby="featured-title" className="bg-paper py-20 sm:py-28 lg:py-36">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Featured" title="From the shelves" intro="A selection from our catalogue. Ask us about availability and specifications." />
          <AnimatedSection>
            <Link to="/products" className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] hover:border-ink">
              View full catalogue <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </AnimatedSection>
        </div>
        <h2 id="featured-title" className="sr-only">Featured products</h2>

        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:mt-16 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {featured.map((p, i) => (
            <AnimatedSection as="li" key={p.id} delay={(i % 4) * 0.07}>
              <ProductCard product={p} onView={(prod) => navigate(`/products?product=${prod.id}`)} />
            </AnimatedSection>
          ))}
        </ul>
      </div>
    </section>
  );
}
