import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Phone, X } from "lucide-react";
import type { Product } from "@/types/product";
import { ProductImage } from "@/components/common/ProductImage";
import { productEnquiryLink } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { useLockBody } from "@/hooks/useLockBody";
import { cn } from "@/lib/utils";

export function ProductDetails({ product, onClose }: { product: Product; onClose: () => void }) {
  useLockBody(true);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const gallery = [product.image, ...product.additionalImages];

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const specs = [{ label: "Brand", value: product.brand }, { label: "Category", value: product.category }, ...product.specifications, { label: "Availability", value: product.availability }];

  return (
    <div className="fixed inset-0 z-[80]">
      <motion.div className="absolute inset-0 bg-ink/60" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
      <div className="absolute inset-0 flex items-end justify-center sm:items-center sm:p-6" onClick={onClose}>
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pd-title"
          onClick={(e) => e.stopPropagation()}
          className="relative grid max-h-[94svh] w-full max-w-5xl grid-rows-[auto_1fr] overflow-y-auto bg-ivory sm:max-h-[90svh] md:grid-cols-2 md:grid-rows-1"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            data-autofocus
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-2 top-2 z-10 flex h-12 w-12 items-center justify-center bg-ivory/90 text-ink hover:bg-ink hover:text-ivory"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>

          <div className="bg-sand/45 p-6 sm:p-10 md:sticky md:top-0 md:self-start">
            <div className="aspect-square w-full max-w-md mx-auto md:max-w-none">
              <ProductImage src={gallery[active]} alt={product.name} priority />
            </div>
            {gallery.length > 1 && (
              <ul className="mt-5 flex justify-center gap-2">
                {gallery.map((g, i) => (
                  <li key={g + i}>
                    <button type="button" onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} aria-current={i === active} className={cn("h-14 w-14 border bg-paper p-1", i === active ? "border-ink" : "border-transparent opacity-70")}>
                      <ProductImage src={g} alt="" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10">
            <p className="eyebrow">{product.brand}</p>
            <h2 id="pd-title" className="mt-3 text-[2rem] leading-[1.05] sm:text-4xl">{product.name}</h2>
            <p className="mt-2 text-sm text-ink/60">{product.category}</p>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-ink/75">{product.description}</p>

            <dl className="mt-7 border-t border-ink/15">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/10 py-3 text-sm">
                  <dt className="text-ink/55">{s.label}</dt>
                  <dd className="font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a
                href={productEnquiryLink(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-ink px-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze"
              >
                <MessageCircle aria-hidden className="h-4 w-4" /> Enquire on WhatsApp
              </a>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink/40 px-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-ivory"
              >
                <Phone aria-hidden className="h-4 w-4" /> Call
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
