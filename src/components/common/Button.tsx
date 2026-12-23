import type { ReactNode, AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-ivory border-ink hover:bg-bronze hover:border-bronze",
  outline: "bg-transparent text-ink border-ink/40 hover:bg-ink hover:text-ivory hover:border-ink",
  light: "bg-ivory text-ink border-ivory hover:bg-sand hover:border-sand",
  "outline-light": "bg-transparent text-ivory border-ivory/40 hover:bg-ivory hover:text-ink hover:border-ivory",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 border px-6 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-out select-none";

interface Common {
  variant?: Variant;
  icon?: boolean;
  className?: string;
  children: ReactNode;
}

type Props =
  | (Common & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">)
  | (Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">)
  | (Common & { to?: undefined; href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">);

export function Button(props: Props) {
  const { variant = "solid", icon = true, className, children, ...rest } = props as Common & Record<string, unknown>;
  const cls = cn(base, variants[variant], className);
  const arrow = icon ? (
    <ArrowUpRight
      aria-hidden
      className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  ) : null;

  if (typeof rest.to === "string") {
    const { to, ...a } = rest as { to: string } & Record<string, unknown>;
    return (
      <Link to={to} className={cls} {...(a as object)}>
        <span>{children}</span>
        {arrow}
      </Link>
    );
  }
  if (typeof rest.href === "string") {
    const { href, ...a } = rest as { href: string } & Record<string, unknown>;
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(a as object)}
      >
        <span>{children}</span>
        {arrow}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...(rest as object)}>
      <span>{children}</span>
      {arrow}
    </button>
  );
}
