import { Search, X } from "lucide-react";

export function ProductSearch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
      <label htmlFor="product-search" className="sr-only">Search products by name</label>
      <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-[1.15rem] w-[1.15rem] -translate-y-1/2 text-ink/50" />
      <input
        id="product-search"
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products or brands"
        className="h-12 w-full border border-ink/25 bg-paper pl-12 pr-12 text-base text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center text-ink/60 hover:text-ink">
          <X aria-hidden className="h-4 w-4" />
        </button>
      )}
    </form>
  );
}
