import type { Category } from "@/types/product";

/**
 * To add a category: append an object here, then use its exact `name`
 * as the `category` of products in products.ts. That's all.
 */
export const categories: Category[] = [
  {
    slug: "adhesives-bonding",
    name: "Adhesives & Bonding",
    blurb: "Fevicol, Araldite and bonding essentials",
    image: "/images/products/fevicol-sh.webp",
    showOnHome: true,
  },
  {
    slug: "locks-security",
    name: "Locks & Security",
    blurb: "Padlocks, rim locks, mortise and knob locks",
    image: "/images/products/godrej-navtal-6-lever-padlock.webp",
    showOnHome: true,
  },
  {
    slug: "door-fittings",
    name: "Door Fittings",
    blurb: "Handles, tower bolts and door sets",
    image: "/images/products/antique-brass-door-kit.webp",
    showOnHome: true,
  },
  {
    slug: "tools-accessories",
    name: "Tools & Accessories",
    blurb: "Spanners, hammers, pliers and drill bits",
    image: "/images/products/rolson-combination-spanner-set.webp",
    showOnHome: true,
  },
  {
    slug: "plumbing-taps",
    name: "Plumbing & Taps",
    blurb: "Chrome and PTMT taps and fittings",
    image: "/images/products/cera-basin-tap.webp",
    showOnHome: true,
  },
  {
    slug: "safety-equipment",
    name: "Safety Equipment",
    blurb: "Industrial and household gloves",
    image: "/images/products/mcr-safety-nitrile-gloves.webp",
    showOnHome: true,
  },
  {
    slug: "silicone-sealants",
    name: "Silicone & Sealants",
    blurb: "Silicone cartridges for sealing and finishing",
    image: "/images/products/duro-dyne-silicone-range.webp",
    showOnHome: true,
  },
  {
    slug: "plywood-boards",
    name: "Plywood & Boards",
    blurb: "Plywood and related board materials",
    image: "/images/site/category-plywood.webp",
    imageFit: "cover",
    showOnHome: true,
  },
  {
    slug: "waterproofing-chemicals",
    name: "Waterproofing & Chemicals",
    blurb: "Dr. Fixit waterproofing and wood-care sprays",
    image: "/images/products/dr-fixit-301-pidicrete-urp.webp",
    showOnHome: false,
  },
];

export const categoryByName = (name: string) => categories.find((c) => c.name === name);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
