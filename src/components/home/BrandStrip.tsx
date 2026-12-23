import { brands } from "@/data/products";
import { AnimatedSection } from "@/components/common/AnimatedSection";

/** Static, typographic list of stocked brands (derived from the catalogue). No logos, no constant motion. */
export function BrandStrip() {
  const list = brands.filter((b) => b !== "Generic");
  return (
    <AnimatedSection as="section" className="border-y border-ink/15">
      <div className="container-page flex flex-col gap-4 py-7 lg:flex-row lg:items-center lg:gap-10">
        <p className="eyebrow shrink-0">Brands we stock</p>
        <ul aria-label="Brands" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-serif text-xl text-ink/80 sm:gap-x-8 sm:text-2xl">
          {list.map((b, i) => (
            <li key={b} className="flex items-center gap-5 sm:gap-8">
              {b}
              {i < list.length - 1 && <span aria-hidden className="hidden h-1 w-1 rotate-45 bg-taupe sm:block" />}
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}
