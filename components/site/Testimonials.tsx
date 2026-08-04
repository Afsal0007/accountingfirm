"use client";

import { useRef } from "react";
import { Quote } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionLink } from "@/components/motion/MotionLink";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";

const testimonials = [
  {
    id: "t1",
    quote:
      "The team are brilliant. So welcoming and helpful, and they really took the time to understand what I needed. Everything was explained clearly.",
    name: "Louise N.",
  },
  {
    id: "t2",
    quote:
      "Their knowledge around arts and construction based industries has been an asset — along with brilliant tax and VAT advice.",
    name: "Antonia S.",
    role: "Artist, Curator and Facilitator",
  },
  {
    id: "t3",
    quote:
      "A safe pair of hands for all my statutory needs. Professional with a personal touch that makes them a pleasure to deal with.",
    name: "Phillip R.",
    role: "Databoss Ltd",
  },
];

export function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-testimonial]");

      gsap.set(cards, { opacity: 0, x: 50 });
      gsap.to(cards, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: EASE_OUT,
        stagger: 0.15,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: gridRef },
  );

  return (
    <section id="testimonials" className="scroll-mt-24 py-20">
      <ScrollAnimate className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">Testimonials</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          What our <span className="text-brand">clients say</span>.
        </h2>
      </ScrollAnimate>

      <div
        ref={gridRef}
        className="mx-auto mt-12 grid w-full max-w-7xl gap-6 px-6 md:grid-cols-3 lg:px-12"
      >
        {testimonials.map((t) => (
          <figure
            key={t.id}
            data-testimonial
            className="rounded-[2rem] border border-border/60 bg-card p-7 shadow-soft transition-transform duration-300 ease-out hover:-translate-y-1.5"
          >
            <Quote className="h-7 w-7 text-brand" strokeWidth={1.5} />
            <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-display text-sm font-semibold">{t.name}</p>
              {t.role ? <p className="text-xs text-muted-foreground">{t.role}</p> : null}
            </figcaption>
          </figure>
        ))}
      </div>

      <ScrollAnimate delay={0.1} className="mt-10 flex flex-col items-center gap-3 px-6 text-center">
        <p className="text-sm text-muted-foreground">
          We are ICAEW members — giving us access to world-leading resources, technical guidance and
          advisory services.
        </p>
        <MotionLink href="/#contact">Get a free consultation</MotionLink>
      </ScrollAnimate>
    </section>
  );
}
