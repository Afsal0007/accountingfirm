"use client";

import { type ReactNode, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface ScrollAnimateProps {
  children: ReactNode;
  className?: string;
  /** Portion of the element that must be visible before animating (0-1). */
  amount?: number;
  /** Seconds to wait before the animation starts. */
  delay?: number;
  /** Animation duration in seconds. */
  duration?: number;
  /** Vertical offset (px) the element travels from. */
  y?: number;
  /** Initial scale the element grows from. */
  scale?: number;
  /** Animate only the first time it enters the viewport. */
  once?: boolean;
}

/**
 * Reusable scroll reveal wrapper.
 * Fades, lifts and scales its children as they enter the viewport.
 * This is the GSAP/ScrollTrigger equivalent of the original Framer Motion
 * `whileInView` component — same defaults, same easing curve.
 */
export function ScrollAnimate({
  children,
  className,
  amount = 0.2,
  delay = 0,
  duration = 0.6,
  y = 40,
  scale = 0.96,
  once = true,
}: ScrollAnimateProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      gsap.set(ref.current, { opacity: 0, y, scale });

      gsap.to(ref.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: EASE_OUT,
        scrollTrigger: {
          trigger: ref.current,
          start: `top ${100 - amount * 100}%`,
          toggleActions: once ? "play none none none" : "play reverse play reverse",
        },
      });
    },
    { scope: ref, dependencies: [amount, delay, duration, y, scale, once] },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
