import { motion } from "motion/react";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface Props {
  items: Product[];
  onView: (p: Product) => void;
  pageSize: number;
}

export function ProductGrid({ items, onView, pageSize }: Props) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6 lg:gap-y-12 xl:grid-cols-4">
      {items.map((p, i) => (
        <motion.li
          key={p.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: Math.min((i % pageSize) % 8, 7) * 0.04, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProductCard product={p} onView={onView} />
        </motion.li>
      ))}
    </ul>
  );
}
