import { AnimatedSection } from "./AnimatedSection";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", className }: Props) {
  const dark = tone === "dark";
  return (
    <AnimatedSection className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", dark && "text-taupe")}>
        <span aria-hidden className={cn("h-px w-8", dark ? "bg-taupe" : "bg-bronze")} />
        {eyebrow}
      </p>
      <h2 className={cn("mt-5 text-[2.15rem] leading-[1.05] sm:text-5xl lg:text-6xl", dark ? "text-ivory" : "text-ink")}>
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 max-w-xl text-[0.98rem] leading-relaxed", dark ? "text-sand/80" : "text-ink/70", align === "center" && "mx-auto")}>
          {intro}
        </p>
      )}
    </AnimatedSection>
  );
}
