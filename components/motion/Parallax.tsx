"use client";

import { type ReactNode, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface ParallaxProps {
  children: ReactNode;
  /** Pixels of vertical travel across the scroll range. */
  offset?: number;
  className?: string;
}

/**
 * Translates its children slightly against the scroll direction.
 * GSAP ScrollTrigger `scrub` equivalent of the original
 * Framer Motion `useScroll` + `useTransform` parallax.
 */
export function Parallax({ children, offset = 60, className }: ParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapperRef.current || !innerRef.current) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      gsap.fromTo(
        innerRef.current,
        { y: -offset },
        {
          y: offset,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: wrapperRef, dependencies: [offset] },
  );

  return (
    <div ref={wrapperRef} className={cn("relative overflow-hidden", className)}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
