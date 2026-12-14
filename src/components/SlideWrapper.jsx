import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../animations/gsapConfig";
import { killTimeline, playSlideEnter } from "../animations/slideAnimations";

function restoreVisibility(root) {
  if (!root) return;
  const items = root.querySelectorAll("[data-reveal]");
  const images = root.querySelectorAll("[data-reveal-image]");
  const masks = root.querySelectorAll("[data-reveal-mask]");
  const lines = root.querySelectorAll("[data-reveal-line]");
  const hLines = root.querySelectorAll("[data-reveal-hline]");
  if (items.length) gsap.set(items, { clearProps: "all", opacity: 1, y: 0 });
  if (images.length) gsap.set(images, { clearProps: "all", opacity: 1, scale: 1 });
  if (lines.length) gsap.set(lines, { clearProps: "all", scaleY: 1, opacity: 0.28 });
  if (hLines.length) gsap.set(hLines, { clearProps: "all", scaleX: 1, opacity: 1 });
  masks.forEach((mask) => {
    if (mask.firstElementChild) {
      gsap.set(mask.firstElementChild, { clearProps: "all", y: 0, yPercent: 0 });
    }
  });
}

export default function SlideWrapper({
  id,
  index,
  currentIndex,
  children,
  flush = false,
  className = "",
}) {
  const rootRef = useRef(null);
  const timelineRef = useRef(null);
  const isActive = index === currentIndex;

  useEffect(() => {
    const root = rootRef.current;
    if (!isActive) {
      killTimeline(timelineRef.current);
      timelineRef.current = null;
      restoreVisibility(root);
      return undefined;
    }

    killTimeline(timelineRef.current);
    timelineRef.current = playSlideEnter(root);

    // Failsafe: never leave content invisible after entrance window
    const failsafe = window.setTimeout(() => {
      restoreVisibility(root);
    }, prefersReducedMotion() ? 0 : 1200);

    return () => {
      window.clearTimeout(failsafe);
      killTimeline(timelineRef.current);
      timelineRef.current = null;
      restoreVisibility(root);
    };
  }, [isActive]);

  return (
    <section
      ref={rootRef}
      id={id}
      className={`slide ${className}`.trim()}
      aria-hidden={!isActive}
      data-slide-index={index}
    >
      <div className={`slide__inner${flush ? " slide__inner--flush" : ""}`}>
        {children}
      </div>
    </section>
  );
}
