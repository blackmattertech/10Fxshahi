import { gsap, prefersReducedMotion, REVEAL_EASE } from "./gsapConfig";

/**
 * Runs entrance animations for the active slide.
 * Always restores visibility if the timeline is killed early (e.g. Strict Mode).
 */
export function playSlideEnter(root, { reducedMotion } = {}) {
  if (!root) return null;

  const reduce = reducedMotion ?? prefersReducedMotion();
  const items = root.querySelectorAll("[data-reveal]");
  const masks = root.querySelectorAll("[data-reveal-mask]");
  const images = root.querySelectorAll("[data-reveal-image]");
  const lines = root.querySelectorAll("[data-reveal-line]");
  const hLines = root.querySelectorAll("[data-reveal-hline]");
  const maskChildren = [];

  masks.forEach((mask) => {
    if (mask.firstElementChild) maskChildren.push(mask.firstElementChild);
  });

  const showAll = () => {
    if (items.length) gsap.set(items, { clearProps: "opacity,transform,y" });
    if (images.length) gsap.set(images, { clearProps: "opacity,transform,scale" });
    if (maskChildren.length) gsap.set(maskChildren, { clearProps: "transform,y,yPercent" });
    if (lines.length) gsap.set(lines, { clearProps: "transform,scaleY,opacity" });
    if (hLines.length) gsap.set(hLines, { clearProps: "transform,scaleX,opacity" });
  };

  if (reduce) {
    showAll();
    return null;
  }

  const tl = gsap.timeline({
    defaults: { ease: REVEAL_EASE },
    onInterrupt: showAll,
  });

  // Ensure cleanup can restore if killed before complete
  tl.eventCallback("onKill", showAll);

  if (items.length) {
    gsap.set(items, { opacity: 0, y: 22 });
    tl.to(
      items,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
      },
      0.08
    );
  }

  maskChildren.forEach((child, index) => {
    gsap.set(child, { yPercent: 110 });
    tl.to(
      child,
      {
        yPercent: 0,
        duration: 0.85,
      },
      0.12 + index * 0.06
    );
  });

  if (images.length) {
    gsap.set(images, { opacity: 0, scale: 1.06 });
    tl.to(
      images,
      {
        opacity: 1,
        scale: 1,
        duration: 1.05,
        stagger: 0.1,
      },
      0.15
    );
  }

  if (lines.length) {
    gsap.set(lines, { scaleY: 0, opacity: 0, transformOrigin: "top center" });
    tl.to(
      lines,
      {
        scaleY: 1,
        opacity: 0.28,
        duration: 0.75,
      },
      0.28
    );
  }

  if (hLines.length) {
    gsap.set(hLines, { scaleX: 0, opacity: 1, transformOrigin: "left center" });
    tl.to(
      hLines,
      {
        scaleX: 1,
        duration: 0.9,
        ease: "power2.inOut",
      },
      0.45
    );
  }

  return tl;
}

export function killTimeline(tl) {
  if (!tl) return;
  // onKill callback restores visibility
  tl.kill();
}
