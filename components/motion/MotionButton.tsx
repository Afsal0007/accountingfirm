"use client";

import { type ButtonHTMLAttributes, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface MotionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "brand" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variantClasses: Record<NonNullable<MotionButtonProps["variant"]>, string> = {
  brand: "bg-brand text-brand-foreground shadow-brand hover:bg-brand-strong",
  outline: "border border-border bg-transparent text-foreground hover:bg-secondary",
  ghost: "bg-transparent text-muted-foreground hover:text-foreground",
};

const sizeClasses: Record<NonNullable<MotionButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

/**
 * Button with hover / tap physics used across the site.
 * GSAP port of the original Framer Motion `whileHover` / `whileTap` button
 * (scale 1.03 on hover, 0.97 on press, spring-like `back.out` ease).
 */
export function MotionButton({
  variant = "brand",
  size = "md",
  className,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  ...rest
}: MotionButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      onMouseEnter={(e) => {
        gsap.to(ref.current, { scale: 1.03, duration: 0.3, ease: "back.out(2)" });
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        gsap.to(ref.current, { scale: 1, duration: 0.3, ease: "back.out(2)" });
        onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        gsap.to(ref.current, { scale: 0.97, duration: 0.15, ease: "power2.out" });
        onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        gsap.to(ref.current, { scale: 1.03, duration: 0.15, ease: "power2.out" });
        onMouseUp?.(e);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    />
  );
}
