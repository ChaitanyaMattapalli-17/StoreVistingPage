import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { categories } from "@/data/categories";
import { brands as allBrands, products } from "@/data/products";
import { sortOptions, type ProductFiltersState, type SortKey } from "@/hooks/useProductFilters";
import { useLockBody } from "@/hooks/useLockBody";
import { cn } from "@/lib/utils";

const heading = "text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-bronze";

export function SortSelect({ value, onChange, className, id = "sort" }: { value: SortKey; onChange: (v: SortKey) => void; className?: string; id?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">Sort products</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as SortKey)}
        className="h-11 w-full appearance-none border border-ink/25 bg-paper bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23242522%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pl-4 pr-10 text-sm font-medium focus:border-ink focus:outline-none"
      >
        {sortOptions.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
      </select>
    </div>
  );
}

function BrandList({ f }: { f: ProductFiltersState }) {
  return (
    <ul className="mt-3 space-y-0.5">
      {allBrands.map((b) => {
        const checked = f.brands.includes(b);
        const count = products.filter((p) => p.brand === b).length;
        return (
          <li key={b}>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.95rem] lg:min-h-9">
              <input type="checkbox" checked={checked} onChange={() => f.toggleBrand(b)} className="peer sr-only" />
              <span aria-hidden className={cn("flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze", checked ? "border-ink bg-ink text-ivory" : "border-ink/35 bg-paper")}>
                {checked && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span className={cn("flex-1", checked ? "font-semibold" : "text-ink/80")}>{b}</span>
              <span className="text-xs text-ink/45">{count}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

/** Desktop sidebar */
export function ProductFilters({ f }: { f: ProductFiltersState }) {
  return (
    <aside aria-label="Product filters" className="space-y-10">
      <div>
        <h2 className={heading + " font-sans"}>Category</h2>
        <ul className="mt-3 border-t border-ink/15">
          {[{ slug: "", name: "All products", count: products.length }, ...categories.map((c) => ({ slug: c.slug, name: c.name, count: products.filter((p) => p.category === c.name).length }))].map((c) => {
            const active = f.categorySlug === c.slug;
            return (
              <li key={c.slug || "all"} className="border-b border-ink/10">
                <button
                  type="button"
                  onClick={() => f.setCategory(c.slug)}
                  aria-pressed={active}
                  className={cn("group flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left text-[0.95rem] transition-colors", active ? "font-semibold text-ink" : "text-ink/70 hover:text-ink")}
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden className={cn("h-px bg-bronze transition-all duration-300", active ? "w-5" : "w-0 group-hover:w-3")} />
                    {c.name}
                  </span>
                  <span className="text-xs text-ink/45">{c.count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <h2 className={heading + " font-sans"}>Brand</h2>
        <BrandList f={f} />
      </div>
      {f.activeCount > 0 && (
        <button type="button" onClick={f.clear} className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4 decoration-ink/30 hover:decoration-ink">
          Clear filters
        </button>
      )}
    </aside>
  );
}

/** Mobile: compact horizontally-scrollable category selector */
export function MobileCategoryBar({ f }: { f: ProductFiltersState }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [f.categorySlug]);
  const items = [{ slug: "", name: "All" }, ...categories.map((c) => ({ slug: c.slug, name: c.name }))];
  return (
    <nav aria-label="Categories" className="-mx-5 sm:-mx-8">
      <ul ref={ref} className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-1 sm:px-8">
        {items.map((c) => {
          const active = f.categorySlug === c.slug;
          return (
            <li key={c.slug || "all"} className="shrink-0">
              <button
                type="button"
                aria-pressed={active}
                onClick={() => f.setCategory(c.slug)}
                className={cn("min-h-11 border px-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] transition-colors", active ? "border-ink bg-ink text-ivory" : "border-ink/25 bg-transparent text-ink/75")}
              >
                {c.name}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Mobile: bottom-sheet drawer with sort + brand */
export function FilterDrawer({ open, onClose, f }: { open: boolean; onClose: () => void; f: ProductFiltersState }) {
  useLockBody(open);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div className="absolute inset-0 bg-ink/50" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filters and sort"
            className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col bg-ivory"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
              <h2 className="font-serif text-2xl">Filters</h2>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close filters" className="-mr-3 flex h-12 w-12 items-center justify-center">
                <X aria-hidden className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6">
              <div>
                <h3 className={heading + " font-sans"}>Sort by</h3>
                <SortSelect id="sort-mobile" value={f.sort} onChange={f.setSort} className="mt-3" />
              </div>
              <div>
                <h3 className={heading + " font-sans"}>Brand</h3>
                <BrandList f={f} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-ink/10 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button type="button" onClick={f.clear} disabled={f.activeCount === 0} className="min-h-12 border border-ink/35 text-[0.78rem] font-semibold uppercase tracking-[0.14em] disabled:opacity-40">
                Clear all
              </button>
              <button type="button" onClick={onClose} className="min-h-12 bg-ink text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ivory">
                Show {f.results.length}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
