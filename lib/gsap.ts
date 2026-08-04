"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);

  // Same cubic-bezier the reference site used for every scroll reveal
  // (Framer Motion's [0.22, 1, 0.36, 1] — a snappy ease-out).
  if (!CustomEase.get("brandEaseOut")) {
    CustomEase.create("brandEaseOut", "0.22, 1, 0.36, 1");
  }
}

export const EASE_OUT = "brandEaseOut";

export { gsap, ScrollTrigger };
