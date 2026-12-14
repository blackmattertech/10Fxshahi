import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsapPlugins() {
  if (registered) return;
  gsap.registerPlugin(Observer, ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const SLIDE_EASE = "power3.inOut";
export const REVEAL_EASE = "power3.out";

export { gsap, Observer, ScrollTrigger };
