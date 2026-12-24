/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit everything here.
 *  Every value marked PLACEHOLDER should be replaced with the
 *  shop's real details before going live.
 * ─────────────────────────────────────────────────────────────
 */
export const siteConfig = {
  // PLACEHOLDER: brand name shown in the navbar, footer and page titles
  name: "M. CHIRANJEEVULU HARDWARES",
  tagline: "Groupby Ganesh Plywoods",
  url: "https://m-chiranjeevulu-hardwares.netlify.app",
  description:
    "Quality plywood, trusted hardware and essential building materials — all under one roof.",

  /**
   * WhatsApp business number in international format, digits only,
   * e.g. "919876543210" (91 = India). Leave "" to let the customer pick
   * a contact in WhatsApp (the prefilled message still works).
   */
  whatsappNumber: "919000575009",
  whatsappDisplay: "9000575009",

  // PLACEHOLDER contact details
  phone: "9440268002",
  phoneHref: "+919440268002",
  email: "ganeshplywoods@gmail.com",
  address: ["# 10-483, Seshapeeran Street", "Chitoor - 517 001, (A.P.)"],
  mapsLink: "https://www.google.com/maps/place/Ganesh+Plywoods/@13.2192561,79.0999725,17z",
  /** Paste the src of the Google Maps "Embed a map" iframe here. Empty shows a placeholder panel. */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3884.0965262196937!2d79.09997249999999!3d13.219256099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad5fcab0aa3ad7%3A0xdbde0643b6ccdf8b!2sGanesh%20Plywoods!5e0!3m2!1sen!2sin!4v1798047013821!5m2!1sen!2sin",

  // PLACEHOLDER opening hours
  hours: [
    { days: "Monday – Sunday", time: "9.30 AM – 9.00 PM" },
  ],

  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],

  /**
   * Contact-form submission. Create a free form on Formspree / Web3Forms /
   * Getform etc. and paste its endpoint URL here. The form POSTs JSON.
   * While empty, the form validates but does NOT pretend to send — it offers
   * a WhatsApp fallback instead.
   */
  formEndpoint: "",

  images: {
    hero: "/images/site/hero-plywood.webp",
    about: "/images/site/about-veneer.webp",
    story: "/images/site/story-veneer.webp",
  },
};

export const navLinks = [
  { label: "Products", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;
