import { Link } from "react-router-dom";
import gLogo from "@/assets/G.png";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link to="/" aria-label={`${siteConfig.name} — home`} className={cn("group inline-flex min-w-0 items-center gap-2 sm:gap-3", className)}>
      <img
        src={gLogo}
        alt=""
        width={500}
        height={500}
        className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("font-serif text-[1.05rem] tracking-tight sm:text-[1.35rem]", light ? "text-ivory" : "text-ink")}>
          {siteConfig.name}
        </span>
        <span className={cn("mt-1 text-[0.48rem] font-semibold uppercase tracking-[0.16em] sm:text-[0.58rem] sm:tracking-[0.26em]", light ? "text-taupe" : "text-bronze")}>
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
