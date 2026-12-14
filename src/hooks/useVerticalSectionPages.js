import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../animations/gsapConfig";

/**
 * Shared vertical page scroller for multi-page slides (07, 08).
 * Avoids ScrollTrigger (it fights scroll-snap and can auto-advance pages).
 */
export function useVerticalSectionPages({
  isActive,
  pageCount,
  onPageChange,
  animatePage,
}) {
  const scrollerRef = useRef(null);
  const pageRefs = useRef([]);
  const animatedPages = useRef(new Set());
  const wasActiveRef = useRef(false);
  const onPageChangeRef = useRef(onPageChange);
  const animatePageRef = useRef(animatePage);
  const activePageRef = useRef(0);

  useEffect(() => {
    onPageChangeRef.current = onPageChange;
  }, [onPageChange]);

  useEffect(() => {
    animatePageRef.current = animatePage;
  }, [animatePage]);

  // Enter / leave + scroll tracking
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    if (!isActive) {
      scroller.scrollTop = 0;
      animatedPages.current.clear();
      wasActiveRef.current = false;
      activePageRef.current = 0;
      onPageChangeRef.current?.(0);
      return undefined;
    }

    const entering = !wasActiveRef.current;
    wasActiveRef.current = true;

    if (entering) {
      scroller.scrollTop = 0;
      activePageRef.current = 0;
      onPageChangeRef.current?.(0);
      // Animate first page after layout settles
      window.requestAnimationFrame(() => {
        const first = pageRefs.current[0];
        if (!first || animatedPages.current.has(0)) return;
        animatedPages.current.add(0);
        animatePageRef.current?.(first, 0, prefersReducedMotion());
      });
    }

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const pageHeight = scroller.clientHeight || 1;
        const nextPage = Math.min(
          pageCount - 1,
          Math.max(0, Math.round(scroller.scrollTop / pageHeight))
        );
        if (nextPage === activePageRef.current) return;
        activePageRef.current = nextPage;
        onPageChangeRef.current?.(nextPage);

        if (!animatedPages.current.has(nextPage)) {
          const page = pageRefs.current[nextPage];
          if (page) {
            animatedPages.current.add(nextPage);
            animatePageRef.current?.(page, nextPage, prefersReducedMotion());
          }
        }
      });
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [isActive, pageCount]);

  const goToPage = (pageIndex) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const clamped = Math.max(0, Math.min(pageCount - 1, pageIndex));
    const top = clamped * (scroller.clientHeight || window.innerHeight);
    scroller.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return { scrollerRef, pageRefs, goToPage };
}
