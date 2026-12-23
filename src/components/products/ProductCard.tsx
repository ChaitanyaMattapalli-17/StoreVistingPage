import { MessageCircle } from "lucide-react";
import type { Product } from "@/types/product";
import { ProductImage } from "@/components/common/ProductImage";
import { productEnquiryLink } from "@/lib/whatsapp";

interface Props {
  product: Product;
  onView: (p: Product) => void;
}

export function ProductCard({ product, onView }: Props) {
  return (
    <article className="group flex h-full flex-col transition-transform duration-500 ease-out hover:-translate-y-1">
      <button
        type="button"
        onClick={() => onView(product)}
        aria-label={`View details: ${product.name}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-sand/45 text-left"
      >
        <div className="h-full w-full p-[11%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
          <ProductImage src={product.image} alt={product.name} />
        </div>
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 px-3 py-2 text-center text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-transform duration-500 ease-out group-hover:translate-y-0 max-lg:hidden">
          View details
        </span>
      </button>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-bronze sm:text-[0.66rem]">{product.brand}</p>
        <h3 className="mt-1.5 text-[1.02rem] leading-snug sm:text-[1.2rem]">
          <button type="button" onClick={() => onView(product)} className="text-left hover:underline hover:decoration-ink/25 hover:underline-offset-4">
            {product.name}
          </button>
        </h3>
        <p className="mt-1 text-xs text-ink/55 sm:text-[0.8rem]">{product.category}</p>

        <div className="mt-auto pt-4">
        <a
          href={productEnquiryLink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${product.name} on WhatsApp`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-ink/35 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory sm:text-[0.72rem]"
        >
          <MessageCircle aria-hidden className="h-4 w-4" />
          Enquire Now
        </a>
        </div>
      </div>
    </article>
  );
}
