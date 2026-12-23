import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, siteConfig } from "@/config/site";
import { useLockBody } from "@/hooks/useLockBody";
import { generalEnquiryLink } from "@/lib/whatsapp";
import { pad } from "@/lib/utils";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLockBody(open);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-40 flex flex-col bg-ink pt-24 text-ivory lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-6">
            <ul>
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.to}
                  className="border-b border-ivory/10"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-5 font-serif text-[2.4rem] leading-none ${isActive ? "text-ivory" : "text-ivory/70"}`
                    }
                  >
                    {l.label}
                    <span className="font-sans text-[0.7rem] tracking-[0.2em] text-taupe">{pad(i + 1)}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>
          <motion.div
            className="space-y-4 px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.55 } }}
            exit={{ opacity: 0 }}
          >
            <a
              href={generalEnquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center bg-ivory px-6 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              Enquire on WhatsApp
            </a>
            <a href={`tel:${siteConfig.phoneHref}`} className="block text-center text-sm text-sand/80">
              {siteConfig.phone}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
