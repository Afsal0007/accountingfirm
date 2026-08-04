"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Quote } from "lucide-react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionButton } from "@/components/motion/MotionButton";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { testimonials } = siteContent;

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
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: gridRef },
  );

  return (
    <section id="testimonials" className="py-20">
      <ScrollAnimate className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{testimonials.eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {testimonials.heading}
        </h2>
      </ScrollAnimate>

      <div ref={gridRef} className="mx-auto mt-12 grid w-full max-w-7xl gap-6 px-6 md:grid-cols-3 lg:px-12">
        {testimonials.items.map((t) => (
          <figure
            key={t.id}
            data-testimonial
            className="rounded-[2rem] border border-border/60 bg-card p-7 shadow-soft transition-transform duration-300 ease-out hover:-translate-y-1.5"
          >
            <Quote className="h-7 w-7 text-brand" strokeWidth={1.5} />
            <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-display text-sm font-semibold">{t.name}</p>
              {t.role ? <p className="text-xs text-muted-foreground">{t.role}</p> : null}
            </figcaption>
          </figure>
        ))}
      </div>

      <ScrollAnimate delay={0.1} className="mt-10 flex flex-col items-center gap-3 px-6 text-center">
        <p className="text-sm text-muted-foreground">{testimonials.note}</p>
        <MotionButton>{testimonials.cta}</MotionButton>
      </ScrollAnimate>
    </section>
  );
}
