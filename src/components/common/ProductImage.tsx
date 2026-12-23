import { useState } from "react";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Product photo. Uses object-contain + multiply blend so white photo backgrounds
 * melt into the neutral card. Falls back to a clean placeholder if the file is missing.
 */
export function ProductImage({ src, alt, className, priority = false }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div role="img" aria-label={`${alt} — image coming soon`} className={cn("flex h-full w-full items-center justify-center", className)}>
        <svg viewBox="0 0 64 64" className="h-1/4 w-1/4 text-taupe/70" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <rect x="8" y="12" width="48" height="40" />
          <path d="M8 40l14-14 12 12 8-8 14 14" />
          <circle cx="44" cy="24" r="3" />
        </svg>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-contain mix-blend-multiply", className)}
    />
  );
}
