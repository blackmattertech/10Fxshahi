import { useCallback, useEffect, useRef, useState } from "react";
import {
  gsap,
  Observer,
  prefersReducedMotion,
  registerGsapPlugins,
  SLIDE_EASE,
} from "../animations/gsapConfig";

registerGsapPlugins();

/**
 * Central horizontal presentation controller.
 * Wheel, keyboard, touch (via GSAP Observer), and programmatic goTo.
 * Vertical multi-page slides (data-vertical-section) page first; leftover
 * trackpad inertia after a horizontal transition is ignored via cooldown.
 */
export function usePresentationNavigation({
  totalSlides,
  trackRef,
  containerRef,
  duration = 0.85,
  onChange,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const indexRef = useRef(0);
  const animatingRef = useRef(false);
  const inputCooldownUntilRef = useRef(0);
  const tweenRef = useRef(null);
  const observerRef = useRef(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const armInputCooldown = useCallback((ms = 550) => {
    inputCooldownUntilRef.current = performance.now() + ms;
  }, []);

  const isInputCooling = useCallback(
    () => performance.now() < inputCooldownUntilRef.current,
    []
  );

  const goTo = useCallback(
    (nextIndex, { force = false } = {}) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (!force && (animatingRef.current || clamped === indexRef.current)) {
        return;
      }

      const track = trackRef.current;
      if (!track) return;

      animatingRef.current = true;
      // Block vertical/horizontal gestures for the whole transition + inertia tail
      armInputCooldown((prefersReducedMotion() ? 80 : duration * 1000) + 500);
      indexRef.current = clamped;
      setCurrentIndex(clamped);
      onChangeRef.current?.(clamped);

      if (tweenRef.current) tweenRef.current.kill();

      const reduce = prefersReducedMotion();
      const tweenDuration = reduce ? 0.01 : duration;

      tweenRef.current = gsap.to(track, {
        x: () => -clamped * window.innerWidth,
        duration: tweenDuration,
        ease: SLIDE_EASE,
        onComplete: () => {
          animatingRef.current = false;
          tweenRef.current = null;
          // Extra beat so trackpad inertia cannot auto-page vertical sections
          armInputCooldown(450);
        },
      });
    },
    [armInputCooldown, duration, totalSlides, trackRef]
  );

  const next = useCallback(() => goTo(indexRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo]);

  useEffect(() => {
    const target = containerRef.current;
    if (!target) return undefined;

    const verticalLockRef = { current: false };
    let verticalUnlockTimer = 0;

    const getActiveVerticalScroller = () => {
      const slide = target.querySelector(
        `[data-slide-index="${indexRef.current}"]`
      );
      if (!slide) return null;
      return slide.querySelector("[data-vertical-section]");
    };

    const getVerticalPageInfo = (scroller) => {
      const pageHeight = scroller.clientHeight || window.innerHeight;
      const pages = scroller.querySelectorAll("[data-vertical-page]");
      const maxFromDom = Math.max(0, pages.length - 1);
      const maxFromScroll = Math.max(
        0,
        Math.round(scroller.scrollHeight / pageHeight) - 1
      );
      const maxPage = Math.max(maxFromDom, maxFromScroll);
      const current = Math.min(
        maxPage,
        Math.max(0, Math.round(scroller.scrollTop / pageHeight))
      );
      return { pageHeight, current, maxPage };
    };

    const tryVerticalPage = (direction) => {
      if (animatingRef.current || isInputCooling() || verticalLockRef.current) {
        return Boolean(getActiveVerticalScroller());
      }

      const scroller = getActiveVerticalScroller();
      if (!scroller) return false;

      const { pageHeight, current, maxPage } = getVerticalPageInfo(scroller);
      const targetPage = current + direction;
      if (targetPage < 0 || targetPage > maxPage) return false;

      verticalLockRef.current = true;
      window.clearTimeout(verticalUnlockTimer);
      scroller.scrollTo({
        top: targetPage * pageHeight,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      verticalUnlockTimer = window.setTimeout(() => {
        verticalLockRef.current = false;
      }, prefersReducedMotion() ? 80 : 700);
      return true;
    };

    const getInnerScroller = (event) => {
      const path = event?.composedPath?.() || (event?.target ? [event.target] : []);
      return path.find(
        (node) =>
          node?.classList?.contains?.("slide__inner") &&
          !node.classList.contains("slide__inner--flush") &&
          node.scrollHeight > node.clientHeight + 1
      );
    };

    const shouldAllowInnerScroll = (event, towardNext) => {
      const scroller = getInnerScroller(event);
      if (!scroller) return false;
      const atTop = scroller.scrollTop <= 1;
      const atBottom =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if (towardNext && !atBottom) return true;
      if (!towardNext && !atTop) return true;
      return false;
    };

    const blockGesture = (self) => {
      if (self.event?.cancelable) self.event.preventDefault();
    };

    observerRef.current = Observer.create({
      target,
      type: "wheel,touch",
      wheelSpeed: -1,
      tolerance: 18,
      preventDefault: false,
      onDown: (self) => {
        if (animatingRef.current || isInputCooling()) {
          blockGesture(self);
          return;
        }
        if (tryVerticalPage(-1)) {
          blockGesture(self);
          return;
        }
        if (shouldAllowInnerScroll(self.event, false)) return;
        blockGesture(self);
        prev();
      },
      onUp: (self) => {
        if (animatingRef.current || isInputCooling()) {
          blockGesture(self);
          return;
        }
        if (tryVerticalPage(1)) {
          blockGesture(self);
          return;
        }
        if (shouldAllowInnerScroll(self.event, true)) return;
        blockGesture(self);
        next();
      },
      onLeft: (self) => {
        if (animatingRef.current || isInputCooling()) {
          blockGesture(self);
          return;
        }
        if (getActiveVerticalScroller()) return;
        blockGesture(self);
        next();
      },
      onRight: (self) => {
        if (animatingRef.current || isInputCooling()) {
          blockGesture(self);
          return;
        }
        if (getActiveVerticalScroller()) return;
        blockGesture(self);
        prev();
      },
    });

    return () => {
      window.clearTimeout(verticalUnlockTimer);
      observerRef.current?.kill();
      observerRef.current = null;
    };
  }, [containerRef, isInputCooling, next, prev]);

  useEffect(() => {
    const getActiveVerticalScroller = () => {
      const root = containerRef.current;
      if (!root) return null;
      const slide = root.querySelector(`[data-slide-index="${indexRef.current}"]`);
      return slide?.querySelector("[data-vertical-section]") || null;
    };

    const scrollVerticalPage = (direction) => {
      if (animatingRef.current || isInputCooling()) return true;
      const scroller = getActiveVerticalScroller();
      if (!scroller) return false;
      const pageHeight = scroller.clientHeight || window.innerHeight;
      const pages = scroller.querySelectorAll("[data-vertical-page]");
      const maxPage = Math.max(
        0,
        pages.length - 1,
        Math.round(scroller.scrollHeight / pageHeight) - 1
      );
      const current = Math.min(
        maxPage,
        Math.max(0, Math.round(scroller.scrollTop / pageHeight))
      );
      const target = current + direction;
      if (target < 0 || target > maxPage) return false;
      scroller.scrollTo({
        top: target * pageHeight,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      return true;
    };

    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || event.target?.isContentEditable) {
        return;
      }

      switch (event.key) {
        case "ArrowRight":
          event.preventDefault();
          if (!animatingRef.current && !isInputCooling()) next();
          break;
        case "ArrowDown":
        case "PageDown":
        case " ":
          event.preventDefault();
          if (animatingRef.current || isInputCooling()) break;
          if (!scrollVerticalPage(1)) next();
          break;
        case "ArrowLeft":
        case "Backspace":
          event.preventDefault();
          if (!animatingRef.current && !isInputCooling()) prev();
          break;
        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          if (animatingRef.current || isInputCooling()) break;
          if (!scrollVerticalPage(-1)) prev();
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          break;
        case "End":
          event.preventDefault();
          goTo(totalSlides - 1);
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [containerRef, goTo, isInputCooling, next, prev, totalSlides]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (!track) return;
      gsap.set(track, { x: -indexRef.current * window.innerWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [trackRef]);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
      observerRef.current?.kill();
    };
  }, []);

  return {
    currentIndex,
    goTo,
    next,
    prev,
    isFirst: currentIndex === 0,
    isLast: currentIndex === totalSlides - 1,
  };
}
