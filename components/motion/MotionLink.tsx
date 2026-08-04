"use client";

import Link from "next/link";
import { type ComponentProps, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type SharedProps = {
  href: string;
  variant?: "brand" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: React.ReactNode;
  onClick?: ComponentProps<"a">["onClick"];
  onMouseEnter?: ComponentProps<"a">["onMouseEnter"];
  onMouseLeave?: ComponentProps<"a">["onMouseLeave"];
  onMouseDown?: ComponentProps<"a">["onMouseDown"];
  onMouseUp?: ComponentProps<"a">["onMouseUp"];
};

const variantClasses: Record<NonNullable<SharedProps["variant"]>, string> = {
  brand: "bg-brand text-brand-foreground shadow-brand hover:bg-brand-strong",
  outline: "border border-border bg-transparent text-foreground hover:bg-secondary",
  ghost: "bg-transparent text-muted-foreground hover:text-foreground",
};

const sizeClasses: Record<NonNullable<SharedProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

/** Link styled like MotionButton, with the same hover / press physics. */
export function MotionLink({
  href,
  variant = "brand",
  size = "md",
  className,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  children,
  onClick,
}: SharedProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const motionHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>) => {
      gsap.to(ref.current, { scale: 1.03, duration: 0.3, ease: "back.out(2)" });
      onMouseEnter?.(e);
    },
    onMouseLeave: (e: React.MouseEvent<HTMLAnchorElement>) => {
      gsap.to(ref.current, { scale: 1, duration: 0.3, ease: "back.out(2)" });
      onMouseLeave?.(e);
    },
    onMouseDown: (e: React.MouseEvent<HTMLAnchorElement>) => {
      gsap.to(ref.current, { scale: 0.97, duration: 0.15, ease: "power2.out" });
      onMouseDown?.(e);
    },
    onMouseUp: (e: React.MouseEvent<HTMLAnchorElement>) => {
      gsap.to(ref.current, { scale: 1.03, duration: 0.15, ease: "power2.out" });
      onMouseUp?.(e);
    },
  };

  if (isExternalHref(href)) {
    return (
      <a ref={ref} href={href} className={classes} onClick={onClick} {...motionHandlers}>
        {children}
      </a>
    );
  }

  return (
    <Link ref={ref} href={href} className={classes} onClick={onClick} {...motionHandlers}>
      {children}
    </Link>
  );
}
