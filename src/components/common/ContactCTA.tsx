import { AnimatedSection } from "./AnimatedSection";
import { Button } from "./Button";

/** Full-width dark call-to-action with a plywood-edge texture. */
export function ContactCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-ink text-ivory">
      <img
        src="/images/site/hero-plywood.webp"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.16] grayscale"
      />
      <div className="container-page relative grid gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:items-end lg:py-36">
        <AnimatedSection className="lg:col-span-8">
          <p className="eyebrow flex items-center gap-3 text-taupe">
            <span aria-hidden className="h-px w-8 bg-taupe" /> Get in touch
          </p>
          <h2 id="cta-title" className="mt-5 text-[2.5rem] leading-[1.02] sm:text-6xl lg:text-7xl">
            Looking for the Right Material for Your Project?
          </h2>
          <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-sand/80 sm:text-lg">
            Get in touch with us and find the right products for your requirements.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.12} className="lg:col-span-4 lg:justify-self-end">
          <Button to="/contact" variant="light" className="w-full sm:w-auto">Contact Our Store</Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
