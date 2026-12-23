export interface Specification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  /** Must match a `name` in data/categories.ts */
  category: string;
  description: string;
  /** Path under /public, e.g. "/images/products/fevicol-sh.webp" */
  image: string;
  additionalImages: string[];
  featured: boolean;
  specifications: Specification[];
  availability: string;
}

export interface Category {
  slug: string;
  name: string;
  blurb: string;
  image: string;
  /** "contain" for product cut-outs (default), "cover" for full-bleed photographs */
  imageFit?: "contain" | "cover";
  /** Show this category on the home page showcase */
  showOnHome: boolean;
}
