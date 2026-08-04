"use client";

import { type ReactNode, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface ParallaxProps {
  children: ReactNode;
  /** Pixels of vertical travel across the scroll range. */
  offset?: number;
  /**
   * Scroll-down motion of the content.
   * - `up` — scene drifts upward (buildings / sun rise through the frame)
   * - `down` — scene drifts downward
   */
  direction?: "up" | "down";
  className?: string;
}

/**
 * Translates its children against the scroll direction.
 * GSAP ScrollTrigger `scrub` equivalent of the original
 * Framer Motion `useScroll` + `useTransform` parallax.
 */
export function Parallax({
  children,
  offset = 60,
  direction = "down",
  className,
}: ParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapperRef.current || !innerRef.current) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      const fromY = direction === "up" ? offset : -offset;
      const toY = direction === "up" ? -offset : offset;

      gsap.fromTo(
        innerRef.current,
        { y: fromY },
        {
          y: toY,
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
    { scope: wrapperRef, dependencies: [offset, direction] },
  );

  return (
    <div ref={wrapperRef} className={cn("relative overflow-hidden", className)}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
