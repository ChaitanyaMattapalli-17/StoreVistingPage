import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/common/Button";
import { ImageReveal } from "@/components/common/AnimatedSection";
import { siteConfig } from "@/config/site";

const lines = ["Everything You", "Need to", "Build Better."];

const lineVariants = {
  hidden: { y: "108%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1.05, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const } }),
};
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="container-page grid gap-10 pb-14 pt-8 sm:pt-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-20 lg:pt-10">
        <div className="min-w-0 lg:col-span-7">
          <motion.p {...fade(0)} className="eyebrow flex items-start gap-3">
            <span aria-hidden className="mt-[0.55em] h-px w-8 shrink-0 bg-bronze" />
            <span>
              Plywood <span aria-hidden>•</span> Hardware <span aria-hidden>•</span> Building Essentials
            </span>
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 text-[3.05rem] leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[5.6rem] xl:text-[6.6rem]"
          >
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 2 ? "italic text-bronze" : ""}`}
                  variants={lineVariants}
                  custom={i}
                  initial="hidden"
                  animate="show"
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fade(0.65)} className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-ink/70 sm:text-lg">
            Quality plywood, trusted hardware and essential building materials — all under one roof.
          </motion.p>

          <motion.div {...fade(0.8)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/products" className="w-full sm:w-auto">Explore Products</Button>
            <Button to="/contact" variant="outline" className="w-full sm:w-auto">Contact Our Store</Button>
          </motion.div>
        </div>

        {/* Image: full-bleed on mobile, framed column on desktop */}
        <div ref={ref} className="-mx-5 sm:mx-0 lg:col-span-5">
          <ImageReveal immediate delay={0.2} className="relative aspect-[5/4] overflow-hidden bg-sand sm:aspect-[16/10] lg:aspect-[4/5]">
            <motion.img
              src={siteConfig.images.hero}
              alt="Cross-section of laminated plywood showing stacked veneer layers"
              width={1200}
              height={1500}
              fetchPriority="high"
              decoding="async"
              style={{ y, scale: 1.14 }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ivory sm:left-5">
              <span>Layer by layer</span>
              <span className="text-ivory/70">Plywood</span>
            </p>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
