import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { navLinks, siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { generalEnquiryLink } from "@/lib/whatsapp";

const head = "text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-taupe";
const link = "inline-block py-1.5 text-[0.95rem] text-sand/80 transition-colors hover:text-ivory";

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-sand/75">{siteConfig.description}</p>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-1">
            {siteConfig.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${link} underline decoration-ivory/20 underline-offset-4 hover:decoration-ivory`}>
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className={`${link} underline decoration-ivory/20 underline-offset-4 hover:decoration-ivory`}>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
          <h2 className={head + " font-sans"}>Explore</h2>
          <ul className="mt-4">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className={link}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Product categories" className="lg:col-span-3">
          <h2 className={head + " font-sans"}>Categories</h2>
          <ul className="mt-4">
            {categories.map((c) => (
              <li key={c.slug}><Link to={`/products?category=${c.slug}`} className={link}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>

        <address className="not-italic lg:col-span-3">
          <h2 className={head + " font-sans"}>Visit &amp; Contact</h2>
          <ul className="mt-4 space-y-4 text-[0.95rem] text-sand/80">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
              <span>
                {siteConfig.address.map((l) => (<span key={l} className="block">{l}</span>))}
                <a href={siteConfig.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block py-1 underline decoration-ivory/25 underline-offset-4 hover:text-ivory">
                  Open in Google Maps
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
              <a href={`tel:${siteConfig.phoneHref}`} className="py-0.5 hover:text-ivory">{siteConfig.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
              <a href={`mailto:${siteConfig.email}`} className="break-all py-0.5 hover:text-ivory">{siteConfig.email}</a>
            </li>
          </ul>
        </address>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-2 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs text-taupe sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Brands and product names belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
