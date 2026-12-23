import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection, ImageReveal } from "@/components/common/AnimatedSection";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/config/site";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-prev-title" className="py-20 sm:py-28 lg:py-36">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
        <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[16/11] lg:col-span-6 lg:aspect-[5/6]">
          <img src={siteConfig.images.about} alt="Close-up of wood veneer grain" loading="lazy" decoding="async" width={1200} height={1500} className="h-full w-full object-cover" />
        </ImageReveal>

        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeading eyebrow="About the Store" title="Materials and hardware, gathered under one roof." />
          <h2 id="about-prev-title" className="sr-only">About the store</h2>
          <AnimatedSection delay={0.1}>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-ink/70">
              We are a plywood and hardware store stocking the adhesives, locks, tools, fittings and building essentials that carpenters, builders and homeowners ask for every day.
            </p>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-ink/70">
              Visit the store, or send us an enquiry — we will help you find the right product for your project.
            </p>
            <div className="mt-8">
              <Button to="/about" variant="outline">Read About Us</Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
