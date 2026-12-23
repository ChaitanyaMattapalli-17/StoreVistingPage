import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Button } from "@/components/common/Button";
import { ProductSearch } from "@/components/products/ProductSearch";
import { FilterDrawer, MobileCategoryBar, ProductFilters, SortSelect } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { useProductFilters } from "@/hooks/useProductFilters";
import { productById } from "@/data/products";
import { generalEnquiryLink } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

const PAGE_SIZE = 12;

export default function Products() {
  const f = useProductFilters();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [drawer, setDrawer] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const openedHere = useRef(false);

  // Reset pagination whenever the filter set changes
  const filterKey = `${f.q}|${f.categorySlug}|${f.brands.join(",")}|${f.sort}`;
  useEffect(() => setVisible(PAGE_SIZE), [filterKey]);

  const selected = productById(params.get("product") ?? "");

  const openProduct = useCallback(
    (p: Product) => {
      openedHere.current = true;
      const next = new URLSearchParams(params);
      next.set("product", p.id);
      setParams(next, { preventScrollReset: true });
    },
    [params, setParams]
  );
  const closeProduct = useCallback(() => {
    if (openedHere.current) { openedHere.current = false; navigate(-1); return; }
    const next = new URLSearchParams(params);
    next.delete("product");
    setParams(next, { replace: true, preventScrollReset: true });
  }, [navigate, params, setParams]);

  const shown = f.results.slice(0, visible);
  const remaining = f.results.length - shown.length;
  const title = f.category ? `${f.category} — Products` : "Products";

  return (
    <>
      <Seo title={title} description="Browse our catalogue of plywood, adhesives, locks, tools, taps, sealants and safety equipment. Enquire on WhatsApp for availability." />

      <section className="border-b border-ink/10">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-bronze" />Catalogue</p>
          <h1 className="mt-5 text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-8xl">{f.category || "Our Products"}</h1>
          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink/70">
            Browse the range by category or brand, then enquire on WhatsApp for availability and details.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-8 py-8 lg:grid-cols-[17rem_1fr] lg:gap-14 lg:py-14">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100svh-8rem)] overflow-y-auto pr-2 no-scrollbar">
            <ProductFilters f={f} />
          </div>
        </div>

        <div className="min-w-0">
          {/* Toolbar */}
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1"><ProductSearch value={f.q} onChange={f.setQ} /></div>
              <button
                type="button"
                onClick={() => setDrawer(true)}
                className="flex min-h-12 items-center justify-center gap-2 border border-ink/30 px-5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] lg:hidden"
                aria-haspopup="dialog"
              >
                <SlidersHorizontal aria-hidden className="h-4 w-4" />
                Filters &amp; Sort
                {f.brands.length + (f.sort !== "featured" ? 1 : 0) > 0 && (
                  <span className="ml-1 flex h-5 min-w-5 items-center justify-center bg-ink px-1 text-[0.65rem] text-ivory">
                    {f.brands.length + (f.sort !== "featured" ? 1 : 0)}
                  </span>
                )}
              </button>
            </div>
            <div className="lg:hidden"><MobileCategoryBar f={f} /></div>
            <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
              <p role="status" aria-live="polite" className="text-sm text-ink/65">
                {f.results.length === 0 ? "No products" : `Showing ${shown.length} of ${f.results.length} ${f.results.length === 1 ? "product" : "products"}`}
              </p>
              <div className="flex items-center gap-5">
                {f.activeCount > 0 && (
                  <button type="button" onClick={f.clear} className="hidden text-[0.72rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4 decoration-ink/30 hover:decoration-ink sm:block lg:hidden">
                    Clear filters
                  </button>
                )}
                <SortSelect value={f.sort} onChange={f.setSort} className="hidden w-48 lg:block" />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mt-8 lg:mt-10">
            {f.results.length > 0 ? (
              <>
                <ProductGrid items={shown} onView={openProduct} pageSize={PAGE_SIZE} />
                {remaining > 0 && (
                  <div className="mt-14 flex flex-col items-center gap-3">
                    <p className="text-sm text-ink/55">{remaining} more {remaining === 1 ? "product" : "products"}</p>
                    <Button variant="outline" icon={false} onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load More</Button>
                  </div>
                )}
              </>
            ) : (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-md py-16 text-center">
                <h2 className="text-3xl">
                  {f.category && !f.q && f.brands.length === 0 ? `${f.category}: enquire for the range` : "No products found"}
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/65">
                  {f.category && !f.q && f.brands.length === 0
                    ? "We are adding this range to the online catalogue. Ask us on WhatsApp for what is available in store."
                    : "Try a different spelling, or clear your filters. If you can't find it, ask us — we may still have it in store."}
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  {f.activeCount > 0 && <Button variant="outline" icon={false} onClick={f.clear}>Clear filters</Button>}
                  <Button href={generalEnquiryLink()}>Ask on WhatsApp</Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <FilterDrawer open={drawer} onClose={() => setDrawer(false)} f={f} />
      <AnimatePresence>{selected && <ProductDetails key={selected.id} product={selected} onClose={closeProduct} />}</AnimatePresence>
    </>
  );
}
