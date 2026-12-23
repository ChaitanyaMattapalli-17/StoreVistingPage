import { BadgeCheck, Headset, LayoutGrid, MapPin, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { pad } from "@/lib/utils";

export const reasons = [
  { icon: ShieldCheck, title: "Quality Products", text: "Materials and hardware chosen for dependable everyday performance." },
  { icon: BadgeCheck, title: "Trusted Brands", text: "Familiar names in adhesives, locks, tools and fittings." },
  { icon: LayoutGrid, title: "Multiple Product Categories", text: "Plywood, hardware, plumbing and safety supplies in one place." },
  { icon: Headset, title: "Reliable Customer Support", text: "Ask us about products, availability and the right fit for your job." },
  { icon: MapPin, title: "Convenient Local Shopping", text: "Walk in, see the product, and pick up what you need." },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-ink py-20 text-ivory sm:py-28 lg:py-36">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow="Why Choose Us" title="Built on the basics, done properly." tone="dark" />
            <h2 id="why-title" className="sr-only">Why choose us</h2>
          </div>
        </div>
        <ul className="lg:col-span-7">
          {reasons.map((r, i) => (
            <AnimatedSection as="li" key={r.title} delay={0.04 * i} className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-ivory/15 py-7 last:border-b sm:gap-x-8 sm:py-9">
              <div className="flex flex-col items-start gap-3">
                <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-taupe">{pad(i + 1)}</span>
                <r.icon aria-hidden strokeWidth={1.4} className="h-7 w-7 text-sand" />
              </div>
              <div>
                <h3 className="text-2xl leading-tight sm:text-[1.9rem]">{r.title}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-sand/75">{r.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </ul>
      </div>
    </section>
  );
}
