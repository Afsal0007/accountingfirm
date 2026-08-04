"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionLink } from "@/components/motion/MotionLink";
import { Parallax } from "@/components/motion/Parallax";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { hero } = siteContent;

  useGSAP(
    () => {
      if (!headingRef.current) return;
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: EASE_OUT },
      );
    },
    { scope: headingRef },
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-6 pt-12 pb-8 lg:px-12">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.35fr]">
        <ScrollAnimate y={24} className="max-w-xs">
          <p className="text-sm leading-relaxed text-muted-foreground">{hero.eyebrow}</p>
        </ScrollAnimate>

        <div>
          <h1
            ref={headingRef}
            className="font-display text-[2.75rem] leading-[0.95] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            <span className="text-brand">{hero.headingPrefix}</span> {hero.headingMid}
            <br />
            {hero.headingSuffix}
          </h1>

          <ScrollAnimate
            delay={0.15}
            y={24}
            className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <MotionLink href="/services">{hero.primaryCta}</MotionLink>
              <MotionLink href="/contact" variant="ghost">
                {hero.secondaryCta}
              </MotionLink>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">{hero.subcopy}</p>
          </ScrollAnimate>
        </div>
      </div>

      <ScrollAnimate delay={0.1} className="mt-10">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-soft">
          <Parallax offset={80} direction="up">
            <img
              src="/images/hero.png"
              alt={hero.imageAlt}
              width={1600}
              height={1000}
              className="h-[320px] w-full scale-125 object-cover sm:h-[460px] lg:h-[560px]"
            />
          </Parallax>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

          <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-3 rounded-full border border-white/20 bg-ink/70 px-4 py-2 backdrop-blur-md">
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-6 w-6 rounded-full border border-ink bg-brand/80"
                  style={{ opacity: 1 - i * 0.15 }}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-surface">{hero.badgeYears}</span>
          </div>

          <div className="pointer-events-none absolute right-5 bottom-5 rounded-full border border-white/20 bg-ink/70 px-4 py-2 text-xs font-medium text-surface backdrop-blur-md">
            {hero.badgeCredential}
          </div>
        </div>
      </ScrollAnimate>
    </section>
  );
}
