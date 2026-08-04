"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionButton } from "@/components/motion/MotionButton";
import { siteContent } from "@/content/placeholder";

export function SiteHeader() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: -24 },
        { opacity: 1, y: 0, duration: 0.6, ease: EASE_OUT },
      );
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="hidden border-b border-border/50 md:block">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2 text-xs text-muted-foreground lg:px-12">
          <div className="flex items-center gap-4">
            <a href={`tel:${siteContent.brand.phone}`} className="hover:text-foreground">
              {siteContent.brand.phone}
            </a>
            <a href={`mailto:${siteContent.brand.email}`} className="hover:text-foreground">
              {siteContent.brand.email}
            </a>
          </div>
          <span>{siteContent.brand.hours}</span>
        </div>
      </div>

      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-12">
        <a href="/" className="font-display text-lg font-bold tracking-tight">
          {siteContent.brand.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {siteContent.nav.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <MotionButton size="sm" aria-label="Contact us">
          Contact
        </MotionButton>
      </nav>
    </header>
  );
}
