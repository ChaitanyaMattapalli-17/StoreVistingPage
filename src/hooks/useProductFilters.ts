import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "@/data/products";
import { categoryBySlug } from "@/data/categories";
import type { Product } from "@/types/product";

export type SortKey = "featured" | "name-asc" | "name-desc" | "brand";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured first" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "brand", label: "Brand A–Z" },
];

const isSort = (v: string | null): v is SortKey => !!v && sortOptions.some((o) => o.value === v);

/** All filter state lives in the URL (?q=&category=&brand=&sort=) so views are shareable and back-button friendly. */
export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  const q = params.get("q") ?? "";
  const categorySlug = params.get("category") ?? "";
  const category = categoryBySlug(categorySlug)?.name ?? "";
  const brands = useMemo(() => params.getAll("brand"), [params]);
  const sortParam = params.get("sort");
  const sort: SortKey = isSort(sortParam) ? sortParam : "featured";

  const update = useCallback(
    (fn: (p: URLSearchParams) => void) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          fn(next);
          return next;
        },
        { replace: true, preventScrollReset: true }
      ),
    [setParams]
  );

  const setQ = useCallback((v: string) => update((p) => (v ? p.set("q", v) : p.delete("q"))), [update]);
  const setCategory = useCallback((slug: string) => update((p) => (slug ? p.set("category", slug) : p.delete("category"))), [update]);
  const setSort = useCallback((s: SortKey) => update((p) => (s === "featured" ? p.delete("sort") : p.set("sort", s))), [update]);
  const toggleBrand = useCallback(
    (b: string) =>
      update((p) => {
        const cur = p.getAll("brand");
        p.delete("brand");
        (cur.includes(b) ? cur.filter((x) => x !== b) : [...cur, b]).forEach((x) => p.append("brand", x));
      }),
    [update]
  );
  const clear = useCallback(
    () =>
      update((p) => {
        ["q", "category", "brand", "sort"].forEach((k) => p.delete(k));
      }),
    [update]
  );

  const results: Product[] = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (tokens.length) {
        const hay = `${p.name} ${p.brand}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    const sorted = [...list];
    switch (sort) {
      case "name-asc": sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "name-desc": sorted.sort((a, b) => b.name.localeCompare(a.name)); break;
      case "brand": sorted.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name)); break;
      default: sorted.sort((a, b) => Number(b.featured) - Number(a.featured)); // stable → keeps catalogue order within groups
    }
    return sorted;
  }, [q, category, brands, sort]);

  const activeCount = (q ? 1 : 0) + (category ? 1 : 0) + brands.length + (sort !== "featured" ? 1 : 0);

  return { q, category, categorySlug: category ? categorySlug : "", brands, sort, results, activeCount, setQ, setCategory, setSort, toggleBrand, clear };
}

export type ProductFiltersState = ReturnType<typeof useProductFilters>;
