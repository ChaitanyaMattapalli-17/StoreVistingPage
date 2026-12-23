import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection, ImageReveal } from "@/components/common/AnimatedSection";
import { ContactCTA } from "@/components/common/ContactCTA";
import { reasons } from "@/components/home/WhyChooseUs";
import { about } from "@/data/about";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { siteConfig } from "@/config/site";
import { pad } from "@/lib/utils";

export default function About() {
  return (
    <>
      <Seo title="About Us" description={`Learn about ${siteConfig.name}, a plywood and hardware store stocking adhesives, locks, tools, taps and building essentials.`} image={siteConfig.images.story} />

      {/* Intro */}
      <section className="py-14 sm:py-20 lg:py-28">
        <div className="container-page">
          <AnimatedSection>
            <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-bronze" />About Us</p>
            <h1 className="mt-5 max-w-5xl text-[3rem] leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[6.5rem]">{about.headline}</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Story */}
      <section aria-labelledby="story-title" className="pb-20 sm:pb-28 lg:pb-36">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-20">
          <ImageReveal className="aspect-[4/3] overflow-hidden bg-sand lg:col-span-7 lg:aspect-[16/11]">
            <img src={siteConfig.images.story} alt="Wood veneer grain" width={1200} height={800} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </ImageReveal>
          <div className="lg:col-span-5 lg:self-end">
            <SectionHeading eyebrow="Our Story" title="What we do" />
            <h2 id="story-title" className="sr-only">Our story</h2>
            <AnimatedSection delay={0.1} className="mt-6 space-y-4 text-[1rem] leading-relaxed text-ink/72">
              {about.story.map((t) => (<p key={t}>{t}</p>))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section aria-labelledby="offer-title" className="border-t border-ink/15 py-20 sm:py-28 lg:py-36">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="What We Offer" title="Everything for the job at hand." />
            <h2 id="offer-title" className="sr-only">What we offer</h2>
          </div>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {about.offer.map((o, i) => (
              <AnimatedSection as="li" key={o.title} delay={(i % 2) * 0.08} className="border-t border-ink/15 py-7">
                <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-bronze">{pad(i + 1)}</span>
                <h3 className="mt-3 text-2xl">{o.title}</h3>
                <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-ink/65">{o.text}</p>
              </AnimatedSection>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Product Range */}
      <section aria-labelledby="range-title" className="bg-ink py-20 text-ivory sm:py-28 lg:py-36">
        <div className="container-page">
          <SectionHeading eyebrow="Our Product Range" title="Browse by category" tone="dark" />
          <h2 id="range-title" className="sr-only">Our product range</h2>
          <ul className="mt-12 border-b border-ivory/15 lg:mt-16">
            {categories.map((c, i) => {
              const n = products.filter((p) => p.category === c.name).length;
              return (
                <AnimatedSection as="li" key={c.slug} className="border-t border-ivory/15">
                  <Link to={`/products?category=${c.slug}`} className="group flex items-center gap-4 py-5 sm:gap-8 sm:py-6">
                    <span className="w-8 text-[0.68rem] font-semibold tracking-[0.2em] text-taupe">{pad(i + 1)}</span>
                    <span className="flex-1 font-serif text-[1.6rem] leading-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">{c.name}</span>
                    <span className="hidden text-sm text-sand/60 sm:block">{n > 0 ? `${n} ${n === 1 ? "product" : "products"}` : "Enquire"}</span>
                    <ArrowUpRight aria-hidden className="h-5 w-5 text-sand/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />
                  </Link>
                </AnimatedSection>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Commitment */}
      <section aria-labelledby="commit-title" className="py-24 sm:py-32 lg:py-44">
        <div className="container-page">
          <AnimatedSection className="mx-auto max-w-4xl text-center">
            <p className="eyebrow flex items-center justify-center gap-3"><span aria-hidden className="h-px w-8 bg-bronze" />Our Commitment to Quality<span aria-hidden className="h-px w-8 bg-bronze" /></p>
            <h2 id="commit-title" className="mt-8 text-[2rem] leading-[1.15] sm:text-5xl lg:text-6xl">{about.commitment}</h2>
          </AnimatedSection>
        </div>
      </section>

      {/* Why customers choose us */}
      <section aria-labelledby="choose-title" className="border-t border-ink/15 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pb-36">
        <div className="container-page">
          <SectionHeading eyebrow="Why Customers Choose Us" title="The reasons, plainly." />
          <h2 id="choose-title" className="sr-only">Why customers choose us</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
            {reasons.map((r, i) => (
              <AnimatedSection as="li" key={r.title} delay={i * 0.05} className="border-t border-ink/20 pt-6">
                <r.icon aria-hidden strokeWidth={1.4} className="h-7 w-7 text-bronze" />
                <h3 className="mt-5 text-[1.45rem] leading-tight">{r.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink/65">{r.text}</p>
              </AnimatedSection>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
