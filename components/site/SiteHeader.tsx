"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { MotionLink } from "@/components/motion/MotionLink";
import { siteContent } from "@/content/placeholder";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      if (!headerRef.current) return;

      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -24 },
        { opacity: 1, y: 0, duration: 0.6, ease: EASE_OUT },
      );

      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current.querySelectorAll("li"),
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, delay: 0.15, ease: EASE_OUT },
        );
      }
    },
    { scope: headerRef },
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const panel = mobilePanelRef.current;
    const list = mobileLinksRef.current;
    if (!panel || !list) return;

    if (menuOpen) {
      gsap.set(panel, { display: "block" });
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.4, ease: EASE_OUT },
      );
      gsap.fromTo(
        list.querySelectorAll("li"),
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.35, stagger: 0.06, delay: 0.08, ease: EASE_OUT },
      );
    } else {
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.28,
        ease: EASE_OUT,
        onComplete: () => {
          gsap.set(panel, { display: "none" });
        },
      });
    }
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-border/70 bg-background/95 shadow-soft backdrop-blur-xl"
          : "border-border/60 bg-background/80 backdrop-blur-xl",
      )}
    >
      <div className="hidden border-b border-border/50 md:block">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2 text-xs text-muted-foreground lg:px-12">
          <div className="flex items-center gap-4">
            <a href={`tel:${siteContent.brand.phone}`} className="transition-colors hover:text-foreground">
              {siteContent.brand.phone}
            </a>
            <a
              href={`mailto:${siteContent.brand.email}`}
              className="transition-colors hover:text-foreground"
            >
              {siteContent.brand.email}
            </a>
          </div>
          <span>{siteContent.brand.hours}</span>
        </div>
      </div>

      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight transition-colors hover:text-brand"
        >
          {siteContent.brand.name}
        </Link>

        <ul ref={linksRef} className="hidden items-center gap-1 md:flex">
          {siteContent.nav.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative mx-1 inline-flex h-10 items-center px-3 text-sm transition-colors",
                    active
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300 ease-out",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <MotionLink href="/contact" size="sm" className="hidden sm:inline-flex">
            Contact
          </MotionLink>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background text-foreground transition-colors hover:bg-secondary md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        ref={mobilePanelRef}
        className="hidden overflow-hidden border-t border-border/60 bg-background md:!hidden"
        style={{ height: 0 }}
      >
        <ul ref={mobileLinksRef} className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-6 py-4">
          {siteContent.nav.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors",
                    active
                      ? "bg-secondary font-medium text-foreground"
                      : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                  )}
                >
                  {link.label}
                  {active ? <span className="h-1.5 w-1.5 rounded-full bg-brand" /> : null}
                </Link>
              </li>
            );
          })}
          <li className="pt-2">
            <MotionLink href="/contact" className="w-full" onClick={() => setMenuOpen(false)}>
              Contact
            </MotionLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
