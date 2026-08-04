"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface StaggerCardItem {
  id: string;
  label: string;
  image: string;
  caption?: string;
  href?: string;
}

export interface StaggerCardsProps {
  items: StaggerCardItem[];
  /** Delay in seconds between each card. */
  stagger?: number;
  className?: string;
  cardClassName?: string;
}

/**
 * Horizontally scrollable row of cards that enter in sequence.
 * GSAP stagger port of the original Framer Motion `staggerChildren` list.
 */
export function StaggerCards({ items, stagger = 0.15, className, cardClassName }: StaggerCardsProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      if (!listRef.current) return;
      const cards = listRef.current.querySelectorAll<HTMLLIElement>("[data-stagger-card]");

      gsap.set(cards, { opacity: 0, x: 50 });

      gsap.to(cards, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: EASE_OUT,
        stagger,
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: listRef, dependencies: [items, stagger] },
  );

  return (
    <ul
      ref={listRef}
      className={cn(
        "flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:px-12",
        className,
      )}
    >
      {items.map((item, index) => {
        const media = (
          <>
            <img
              src={item.image}
              alt={item.label}
              loading="lazy"
              width={900}
              height={1200}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-full border border-white/25 bg-ink/70 px-4 py-2 backdrop-blur-md">
              <p className="truncate text-sm font-medium text-surface">{item.label}</p>
              {item.caption ? <p className="truncate text-xs text-surface/70">{item.caption}</p> : null}
            </div>
          </>
        );

        return (
          <li
            key={item.id}
            data-stagger-card
            className={cn(
              "group relative aspect-[3/4] w-[240px] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[280px]",
              index % 2 === 1 && "lg:mt-14",
              cardClassName,
            )}
          >
            {item.href ? (
              <Link href={item.href} className="absolute inset-0 block" aria-label={item.label}>
                {media}
              </Link>
            ) : (
              media
            )}
          </li>
        );
      })}
    </ul>
  );
}
