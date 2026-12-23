import type { Product } from "@/types/product";

/**
 * ─────────────────────────────────────────────────────────────
 *  PRODUCT CATALOGUE — add / edit / remove products here.
 *
 *  Only id, name, brand, category, description and image are required.
 *  `category` must exactly match a category name in categories.ts.
 *  Images live in /public/images/products/ — see README.md.
 *
 *  The sample entries were built from the supplied reference
 *  document. Where the brand was not legible it is set to "Generic" —
 *  please correct brands, names and descriptions to match your stock.
 * ─────────────────────────────────────────────────────────────
 */
const img = (file: string) => `/images/products/${file}.webp`;

const item = (p: Partial<Product> & Pick<Product, "id" | "name" | "brand" | "category" | "description" | "image">): Product => ({
  additionalImages: [],
  featured: false,
  specifications: [],
  availability: "Enquire for availability",
  ...p,
});

export const products: Product[] = [
  // ── Adhesives & Bonding ───────────────────────────────────
  item({
    id: "adhesive-001", name: "Fevicol SH", brand: "Fevicol", category: "Adhesives & Bonding",
    description: "Synthetic resin adhesive for woodwork and general bonding.",
    image: img("fevicol-sh"), featured: true,
    specifications: [{ label: "Type", value: "Synthetic resin adhesive" }],
  }),
  item({
    id: "adhesive-002", name: "Fevicol SR 998", brand: "Fevicol", category: "Adhesives & Bonding",
    description: "Synthetic rubber adhesive. Highly inflammable and contains solvent — use with care.",
    image: img("fevicol-sr-998"), featured: true,
    specifications: [{ label: "Type", value: "Synthetic rubber adhesive" }],
  }),
  item({
    id: "adhesive-003", name: "Fevicol HeatX", brand: "Fevicol", category: "Adhesives & Bonding",
    description: "Heatproof adhesive, ideal for vertical lamination.",
    image: img("fevicol-heatx"), featured: true,
    specifications: [{ label: "Type", value: "Heatproof adhesive" }, { label: "Best for", value: "Vertical lamination" }],
  }),
  item({
    id: "adhesive-004", name: "Araldite AW 106 with Hardener HV 953 IN", brand: "Araldite", category: "Adhesives & Bonding",
    description: "Standard epoxy resin with matching hardener for strong two-part bonding.",
    image: img("araldite-aw-106-hardener-hv-953"), featured: true,
    specifications: [{ label: "Resin", value: "AW 106" }, { label: "Hardener", value: "HV 953 IN" }],
  }),
  item({
    id: "adhesive-005", name: "ABRD 5123 Masking Tape", brand: "ABRD", category: "Adhesives & Bonding",
    description: "High performance masking tape for painting and finishing work.",
    image: img("abrd-5123-masking-tape"),
    specifications: [{ label: "Model", value: "5123" }],
  }),

  // ── Locks & Security ──────────────────────────────────────
  item({
    id: "lock-001", name: "Godrej Navtal 6 Levers Padlock", brand: "Godrej", category: "Locks & Security",
    description: "Brass padlock with six levers, supplied with keys.",
    image: img("godrej-navtal-6-lever-padlock"), featured: true,
    specifications: [{ label: "Levers", value: "6" }, { label: "Finish", value: "Brass" }],
  }),
  item({
    id: "lock-002", name: "Godrej Duralock Disc Padlock", brand: "Godrej", category: "Locks & Security",
    description: "Stainless steel disc padlock supplied with keys.",
    image: img("godrej-duralock-disc-padlock"),
    specifications: [{ label: "Material", value: "Stainless steel" }, { label: "Style", value: "Disc" }],
  }),
  item({
    id: "lock-003", name: "Konark Premier 10 Levers Padlock", brand: "Konark", category: "Locks & Security",
    description: "Round ten-lever padlock supplied with keys.",
    image: img("konark-premier-10-lever-padlock"),
    specifications: [{ label: "Levers", value: "10" }],
  }),
  item({
    id: "lock-004", name: "Link PT 50 Brass Padlock", brand: "Link", category: "Locks & Security",
    description: "Brass body padlock with steel shackle and keys.",
    image: img("link-pt-50-brass-padlock"),
    specifications: [{ label: "Model", value: "PT 50" }, { label: "Body", value: "Brass" }],
  }),
  item({
    id: "lock-005", name: "Link Round 57 Padlock", brand: "Link", category: "Locks & Security",
    description: "Round double-locking padlock with six brass levers.",
    image: img("link-round-57-padlock"), featured: true,
    specifications: [{ label: "Model", value: "Round 57" }, { label: "Levers", value: "6 brass" }, { label: "Locking", value: "Double locking" }],
  }),
  item({
    id: "lock-006", name: "Globe Brass Padlock", brand: "Globe", category: "Locks & Security",
    description: "Brass padlocks supplied with keys.",
    image: img("globe-brass-padlock"),
    specifications: [{ label: "Body", value: "Brass" }],
  }),
  item({
    id: "lock-007", name: "Iron Padlock with Brass Plate", brand: "Generic", category: "Locks & Security",
    description: "Iron body padlock with brass nameplate and keys.",
    image: img("iron-padlock-brass-plate"),
  }),
  item({
    id: "lock-008", name: "Godrej Rim Lock, Brass Finish", brand: "Godrej", category: "Locks & Security",
    description: "Rim lock with cylinder, supplied with keys.",
    image: img("godrej-rim-lock-brass"),
  }),
  item({
    id: "lock-009", name: "Godrej Rim Lock, Silver Finish", brand: "Godrej", category: "Locks & Security",
    description: "Silver finish rim lock supplied with key.",
    image: img("godrej-rim-lock-silver"),
  }),
  item({
    id: "lock-010", name: "Godrej Rim Lock, Brown", brand: "Godrej", category: "Locks & Security",
    description: "Rim lock with cylinder for door security.",
    image: img("godrej-rim-lock-brown"),
  }),
  item({
    id: "lock-011", name: "Nova Rim Lock", brand: "Nova", category: "Locks & Security",
    description: "Rim lock with latch bolts, supplied with keys.",
    image: img("nova-rim-lock"),
  }),
  item({
    id: "lock-012", name: "Heavy Duty Deadbolt Rim Lock", brand: "Generic", category: "Locks & Security",
    description: "Three-bolt rim lock for main doors, supplied with keys.",
    image: img("deadbolt-rim-lock"),
  }),
  item({
    id: "lock-013", name: "Mortise Lock with Lever Handle", brand: "Generic", category: "Locks & Security",
    description: "Brass finish mortise lock body with lever handle set.",
    image: img("mortise-lock-lever-handle"),
    specifications: [{ label: "Finish", value: "Brass" }],
  }),
  item({
    id: "lock-014", name: "Europa Cylindrical Knob Lock", brand: "Europa", category: "Locks & Security",
    description: "Stainless finish cylindrical knob lock with latch.",
    image: img("europa-knob-lock"),
  }),

  // ── Door Fittings ─────────────────────────────────────────
  item({
    id: "door-001", name: "Antique Brass Door Fittings Set", brand: "Generic", category: "Door Fittings",
    description: "Decorative door set with aldrop, tower bolts, handles and door chain.",
    image: img("antique-brass-door-kit"), featured: true,
    specifications: [{ label: "Finish", value: "Antique brass" }],
  }),

  // ── Tools & Accessories ───────────────────────────────────
  item({
    id: "tool-001", name: "PYE 595 Screwdriver Set", brand: "PYE", category: "Tools & Accessories",
    description: "Interchangeable-bit screwdriver kit in a compact holder.",
    image: img("pye-595-screwdriver-set"),
    specifications: [{ label: "Model", value: "595" }],
  }),
  item({
    id: "tool-002", name: "Combination Pliers", brand: "Generic", category: "Tools & Accessories",
    description: "Combination pliers with insulated comfort grips.",
    image: img("combination-pliers"),
  }),
  item({
    id: "tool-003", name: "Rolson Combination Spanner Set", brand: "Rolson", category: "Tools & Accessories",
    description: "Open-end and ring combination spanners in graduated sizes.",
    image: img("rolson-combination-spanner-set"), featured: true,
  }),
  item({
    id: "tool-004", name: "Wood Drill Bit Set", brand: "Generic", category: "Tools & Accessories",
    description: "Graduated twist drill bits for woodworking.",
    image: img("wood-drill-bit-set"),
  }),
  item({
    id: "tool-005", name: "Hand Tool Assortment", brand: "Generic", category: "Tools & Accessories",
    description: "Spanners, screwdrivers and pliers for everyday workshop use.",
    image: img("hand-tool-assortment"),
  }),
  item({
    id: "tool-006", name: "Claw Hammer", brand: "Generic", category: "Tools & Accessories",
    description: "Claw hammer with wooden handle for carpentry.",
    image: img("claw-hammer"),
  }),
  item({
    id: "tool-007", name: "Copper Face Hammer", brand: "Generic", category: "Tools & Accessories",
    description: "Soft-faced hammer with wooden handle.",
    image: img("copper-face-hammer"),
  }),
  item({
    id: "tool-008", name: "Cross Pein Hammer", brand: "Generic", category: "Tools & Accessories",
    description: "Cross pein hammer with wooden handle.",
    image: img("cross-pein-hammer"),
  }),

  // ── Plumbing & Taps ───────────────────────────────────────
  item({
    id: "plumbing-001", name: "Watertec PTMT Taps", brand: "Watertec", category: "Plumbing & Taps",
    description: "Polymer (PTMT) taps in a range of styles.",
    image: img("watertec-ptmt-taps"),
    specifications: [{ label: "Material", value: "PTMT" }],
  }),
  item({
    id: "plumbing-002", name: "Hindware Pillar Cock", brand: "Hindware", category: "Plumbing & Taps",
    description: "Chrome finish pillar cock with aerated outlet.",
    image: img("hindware-pillar-cock"),
    specifications: [{ label: "Finish", value: "Chrome" }],
  }),
  item({
    id: "plumbing-003", name: "Cera Basin Tap", brand: "Cera", category: "Plumbing & Taps",
    description: "Chrome finish basin tap with swan neck spout.",
    image: img("cera-basin-tap"), featured: true,
    specifications: [{ label: "Finish", value: "Chrome" }],
  }),

  // ── Safety Equipment ──────────────────────────────────────
  item({
    id: "safety-001", name: "MCR Safety Nitrile Coated Gloves", brand: "MCR Safety", category: "Safety Equipment",
    description: "Abrasion-resistant gloves with nitrile coated palm.",
    image: img("mcr-safety-nitrile-gloves"),
  }),
  item({
    id: "safety-002", name: "Industrial Rubber Gloves", brand: "Generic", category: "Safety Equipment",
    description: "Heavy-duty rubber gloves for industrial use.",
    image: img("industrial-rubber-gloves-orange"),
  }),
  item({
    id: "safety-003", name: "Household Rubber Gloves", brand: "Generic", category: "Safety Equipment",
    description: "Flexible rubber gloves for household and cleaning use.",
    image: img("household-gloves-yellow"),
  }),

  // ── Silicone & Sealants ───────────────────────────────────
  item({
    id: "sealant-001", name: "Boss Silicone Sealant", brand: "Boss", category: "Silicone & Sealants",
    description: "Silicone sealant cartridge for sealing and finishing.",
    image: img("boss-silicone-sealant"),
  }),
  item({
    id: "sealant-002", name: "Duro Dyne Silicone Sealant Range", brand: "Duro Dyne", category: "Silicone & Sealants",
    description: "Silicone sealant cartridges in red, aluminium, clear and white.",
    image: img("duro-dyne-silicone-range"), featured: true,
    specifications: [{ label: "Variants", value: "SSR-C, SSA-C, SSC-C, SSW-C" }],
  }),

  // ── Waterproofing & Chemicals ─────────────────────────────
  item({
    id: "chem-001", name: "Dr. Fixit 301 Pidicrete URP", brand: "Dr. Fixit", category: "Waterproofing & Chemicals",
    description: "Latex additive for repairs and waterproofing.",
    image: img("dr-fixit-301-pidicrete-urp"), featured: true,
  }),
  item({
    id: "chem-002", name: "Dr. Fixit 101 LW+", brand: "Dr. Fixit", category: "Waterproofing & Chemicals",
    description: "Integral liquid waterproofing compound for cement and concrete.",
    image: img("dr-fixit-101-lw-plus"),
  }),
  item({
    id: "chem-003", name: "Terminator Anpex Wood Spray", brand: "Terminator", category: "Waterproofing & Chemicals",
    description: "Wood care spray in a trigger bottle.",
    image: img("terminator-anpex-wood-spray"),
  }),
  item({
    id: "chem-004", name: "Terminator Anpex Wood Aerosol", brand: "Terminator", category: "Waterproofing & Chemicals",
    description: "Colourless wood care aerosol cans.",
    image: img("terminator-anpex-wood-cans"),
  }),
];

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort((a, b) => {
  if (a === "Generic") return 1;
  if (b === "Generic") return -1;
  return a.localeCompare(b);
});

export const productById = (id: string) => products.find((p) => p.id === id);
