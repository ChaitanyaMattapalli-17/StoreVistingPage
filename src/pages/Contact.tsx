import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { ContactForm } from "@/components/common/ContactForm";
import { siteConfig } from "@/config/site";
import { generalEnquiryLink } from "@/lib/whatsapp";

const row = "flex gap-4 border-t border-ink/15 py-5";
const label = "text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bronze";

export default function Contact() {
  return (
    <>
      <Seo title="Contact Us" description={`Contact ${siteConfig.name} — call, WhatsApp, email or visit the store. Send an enquiry about plywood, hardware and building materials.`} />

      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <AnimatedSection>
            <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-bronze" />Contact Us</p>
            <h1 className="mt-5 max-w-4xl text-[3rem] leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[6rem]">Let's find the right material.</h1>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-ink/70">Send an enquiry, message us on WhatsApp, or visit the store.</p>
          </AnimatedSection>
        </div>
      </section>

      <section aria-label="Contact details and form" className="pb-20 sm:pb-28">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
          <AnimatedSection className="lg:col-span-5">
            <ul className="border-b border-ink/15">
              <li className={row}>
                <Phone aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                <div><p className={label}>Phone</p><a href={`tel:${siteConfig.phoneHref}`} className="mt-1.5 inline-block py-1 font-serif text-2xl hover:text-bronze">{siteConfig.phone}</a></div>
              </li>
              <li className={row}>
                <MessageCircle aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                <div><p className={label}>WhatsApp</p><a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block py-1 font-serif text-2xl hover:text-bronze">{siteConfig.whatsappDisplay}</a></div>
              </li>
              <li className={row}>
                <Mail aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                <div className="min-w-0"><p className={label}>Email</p><a href={`mailto:${siteConfig.email}`} className="mt-1.5 inline-block break-all py-1 font-serif text-2xl hover:text-bronze">{siteConfig.email}</a></div>
              </li>
              <li className={row}>
                <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                <address className="not-italic">
                  <p className={label}>Store address</p>
                  <p className="mt-2 text-[1.02rem] leading-relaxed">{siteConfig.address.map((l) => (<span key={l} className="block">{l}</span>))}</p>
                  <a href={siteConfig.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block py-1 text-sm underline underline-offset-4 decoration-ink/30 hover:decoration-ink">Get directions</a>
                </address>
              </li>
              <li className={row}>
                <Clock aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                <div className="flex-1"><p className={label}>Opening hours</p>
                  <dl className="mt-2 space-y-1 text-[0.98rem]">
                    {siteConfig.hours.map((h) => (<div key={h.days} className="flex justify-between gap-4"><dt className="text-ink/65">{h.days}</dt><dd className="font-medium">{h.time}</dd></div>))}
                  </dl>
                </div>
              </li>
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:col-span-7">
            <div className="border border-ink/15 bg-paper p-6 sm:p-10">
              <h2 className="text-3xl sm:text-4xl">Send an enquiry</h2>
              <p className="mb-8 mt-2 text-sm text-ink/60">Fields marked * are required.</p>
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Map */}
      <section aria-label="Store location" className="border-t border-ink/15">
        <div className="relative h-[28.125rem] bg-sand/50 sm:h-[32rem] lg:h-[36rem]">
          {siteConfig.mapEmbedUrl ? (
            <iframe title={`${siteConfig.name} on Google Maps`} src={siteConfig.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" allowFullScreen />
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <MapPin aria-hidden className="h-8 w-8 text-bronze" strokeWidth={1.4} />
              <p className="mt-4 font-serif text-3xl">Google Maps embed placeholder</p>
              <p className="mt-2 max-w-sm text-sm text-ink/60">Add the map embed URL as <code className="bg-ink/10 px-1">mapEmbedUrl</code> in <code className="bg-ink/10 px-1">src/config/site.ts</code>.</p>
              <a href={siteConfig.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center border border-ink/40 px-5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] hover:bg-ink hover:text-ivory">Open Google Maps</a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
