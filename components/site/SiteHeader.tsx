"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionLink } from "@/components/motion/MotionLink";
import { siteContent } from "@/content/placeholder";

const links = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
] as const;

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      if (!headerRef.current) return;
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -24 },
        { opacity: 1, y: 0, duration: 0.6, ease: EASE_OUT },
      );
    },
    { scope: headerRef },
  );

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="hidden border-b border-border/50 md:block">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2 text-xs text-muted-foreground lg:px-12">
          <div className="flex items-center gap-4">
            <a href={`tel:${siteContent.brand.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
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
        <Link href="/#top" className="font-display text-lg font-bold tracking-tight">
          Alpha<span className="text-brand">Digi</span>AI
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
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

        <div className="flex items-center gap-2">
          <MotionLink href="/#contact" size="sm" className="hidden sm:inline-flex" aria-label="Contact us">
            Contact
          </MotionLink>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-6 py-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex rounded-2xl px-4 py-3 text-base text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <MotionLink href="/#contact" className="w-full" onClick={() => setMenuOpen(false)}>
                Contact
              </MotionLink>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
