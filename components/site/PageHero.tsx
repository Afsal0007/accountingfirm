"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionLink } from "@/components/motion/MotionLink";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";

export interface PageHeroProps {
  eyebrow: string;
  heading: string;
  subcopy: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

/** Interior page hero — same typography and motion language as the home hero. */
export function PageHero({ eyebrow, heading, subcopy, primaryCta, secondaryCta }: PageHeroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!headingRef.current) return;
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 36, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: EASE_OUT },
      );
    },
    { scope: headingRef },
  );

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklab,var(--brand)_18%,transparent),transparent_55%)]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-16 pb-14 lg:px-12 lg:pt-20 lg:pb-16">
        <ScrollAnimate y={20} className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
        </ScrollAnimate>

        <h1
          ref={headingRef}
          className="mt-4 max-w-3xl font-display text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          {heading}
        </h1>

        <ScrollAnimate delay={0.12} y={24} className="mt-5 max-w-2xl">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{subcopy}</p>
        </ScrollAnimate>

        {(primaryCta || secondaryCta) && (
          <ScrollAnimate delay={0.2} y={20} className="mt-8 flex flex-wrap items-center gap-3">
            {primaryCta ? <MotionLink href={primaryCta.href}>{primaryCta.label}</MotionLink> : null}
            {secondaryCta ? (
              <MotionLink href={secondaryCta.href} variant="ghost">
                {secondaryCta.label}
              </MotionLink>
            ) : null}
          </ScrollAnimate>
        )}
      </div>
    </section>
  );
}
