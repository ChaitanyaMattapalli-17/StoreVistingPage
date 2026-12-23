import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { ProductImage } from "@/components/common/ProductImage";
import { cn, pad } from "@/lib/utils";

/** Editorial layout: each card gets its own span + proportion (mobile → desktop). Order follows categories.ts (showOnHome). */
const layout: Array<{ span: string; ratio: string; offset?: string }> = [
  { span: "col-span-2 lg:col-span-5", ratio: "aspect-[16/11] lg:aspect-[4/5]" },
  { span: "col-span-1 lg:col-span-4", ratio: "aspect-[4/5]", offset: "lg:mt-20" },
  { span: "col-span-1 lg:col-span-3", ratio: "aspect-[4/5] lg:aspect-[3/4]", offset: "lg:mt-8" },
  { span: "col-span-1 lg:col-span-3", ratio: "aspect-[4/5] lg:aspect-[3/4]" },
  { span: "col-span-1 lg:col-span-4", ratio: "aspect-[4/5] lg:aspect-square", offset: "lg:mt-12" },
  { span: "col-span-2 lg:col-span-5", ratio: "aspect-[16/11] lg:aspect-[5/4]" },
  { span: "col-span-1 lg:col-span-6", ratio: "aspect-[4/5] lg:aspect-[16/10]" },
  { span: "col-span-1 lg:col-span-6", ratio: "aspect-[4/5] lg:aspect-[16/10]" },
];

export function CategoryShowcase() {
  const shown = categories.filter((c) => c.showOnHome);
  return (
    <section aria-labelledby="cat-title" className="py-20 sm:py-28 lg:py-36">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Range"
            title="Shop by category"
            intro="From adhesives and locks to taps, tools and plywood — find what your project needs."
          />
          <AnimatedSection>
            <Link to="/products" className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] hover:border-ink">
              All products <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </AnimatedSection>
        </div>
        <h2 id="cat-title" className="sr-only">Product categories</h2>

        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-16 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
          {shown.map((c, i) => {
            const l = layout[i % layout.length];
            const count = products.filter((p) => p.category === c.name).length;
            return (
              <AnimatedSection as="li" key={c.slug} delay={(i % 3) * 0.08} className={cn(l.span, l.offset)}>
                <Link to={`/products?category=${c.slug}`} className="group block" aria-label={`${c.name} — ${count} ${count === 1 ? "product" : "products"}`}>
                  <div className={cn("relative overflow-hidden bg-sand/45", l.ratio)}>
                    {c.imageFit === "cover" ? (
                      <img
                        src={c.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="h-full w-full p-[12%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                        <ProductImage src={c.image} alt="" />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 text-[0.65rem] font-semibold tracking-[0.2em] text-ink/60 sm:left-4 sm:top-4">
                      {pad(i + 1)}
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[1.3rem] leading-tight sm:text-2xl">{c.name}</h3>
                      <p className="mt-1.5 hidden text-sm text-ink/60 sm:block">{c.blurb}</p>
                      <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-bronze">
                        {count > 0 ? `${count} ${count === 1 ? "product" : "products"}` : "Enquire for range"}
                      </p>
                    </div>
                    <ArrowUpRight aria-hidden className="mt-1.5 h-5 w-5 shrink-0 text-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </div>
                </Link>
              </AnimatedSection>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
