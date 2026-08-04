"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";

/** Refresh ScrollTrigger after client-side route changes. */
export function ScrollTriggerRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 50);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
