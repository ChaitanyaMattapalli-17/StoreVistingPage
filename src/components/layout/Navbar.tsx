import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { navLinks } from "@/config/site";
import { Logo } from "@/components/common/Logo";
import { MobileMenu } from "./MobileMenu";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

export function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-500",
          scrolled || open ? "border-b border-ink/10 bg-ivory/95 backdrop-blur-sm" : "border-b border-transparent bg-ivory"
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between lg:h-20">
          <Logo tone="dark" />

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative py-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                    isActive ? "text-ink" : "text-ink/55 hover:text-ink"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-bronze"
                        transition={{ type: "spring", stiffness: 380, damping: 36 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="group relative inline-flex min-h-11 items-center overflow-hidden bg-ink px-6 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ivory"
            >
              <span className="absolute inset-0 -translate-x-full bg-bronze transition-transform duration-500 ease-out group-hover:translate-x-0" aria-hidden />
              <span className="relative">Enquire Now</span>
            </Link>
          </nav>

          <button
            type="button"
            className="relative -mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <motion.span
              aria-hidden
              className={cn("absolute h-px w-6", open ? "bg-ivory" : "bg-ink")}
              animate={{ y: open ? 0 : -4, rotate: open ? 45 : 0 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.span
              aria-hidden
              className={cn("absolute h-px w-6", open ? "bg-ivory" : "bg-ink")}
              animate={{ y: open ? 0 : 4, rotate: open ? -45 : 0 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
