import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../animations/gsapConfig";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import { GLANCE_METRICS } from "../content/glanceMetrics";
import "../styles/glance-slide.css";

function formatMetricValue(metric, current) {
  if (metric.id === "established") return String(Math.round(current));
  return String(Math.round(current));
}

export default function GlanceSlide({ index, currentIndex }) {
  const isActive = index === currentIndex;
  const numbersRef = useRef([]);
  const countTweensRef = useRef([]);

  useEffect(() => {
    countTweensRef.current.forEach((tween) => tween?.kill());
    countTweensRef.current = [];

    if (!isActive) {
      GLANCE_METRICS.forEach((metric, i) => {
        const el = numbersRef.current[i];
        if (el) el.textContent = metric.display;
      });
      return undefined;
    }

    const reduce = prefersReducedMotion();

    GLANCE_METRICS.forEach((metric, i) => {
      const el = numbersRef.current[i];
      if (!el) return;

      if (reduce) {
        el.textContent = metric.display;
        return;
      }

      const state = { value: metric.id === "established" ? 1980 : 0 };
      el.textContent = formatMetricValue(metric, state.value);

      const tween = gsap.to(state, {
        value: metric.value,
        duration: metric.id === "established" ? 1.15 : 1.35,
        delay: 0.28 + i * 0.12,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = formatMetricValue(metric, state.value);
        },
        onComplete: () => {
          el.textContent = metric.display;
        },
      });

      countTweensRef.current.push(tween);
    });

    return () => {
      countTweensRef.current.forEach((tween) => tween?.kill());
      countTweensRef.current = [];
    };
  }, [isActive]);

  return (
    <SlideWrapper id="glance" index={index} currentIndex={currentIndex}>
      <div className="glance-slide">
        <div className="glance-slide__intro">
          <Eyebrow accent>TEN FABRICS AT A GLANCE</Eyebrow>
          <Headline className="glance-slide__headline">
            Built on Heritage. Positioned for Growth.
          </Headline>
          <Lede>
            A family manufacturing foundation, evolving into an international
            apparel business.
          </Lede>
        </div>

        <div className="glance-slide__metrics" aria-label="Key company metrics">
          {GLANCE_METRICS.map((metric, i) => (
            <div key={metric.id} className="glance-slide__metric" data-reveal>
              <span className="glance-slide__accent" aria-hidden="true" />
              <p
                className="glance-slide__value"
                ref={(node) => {
                  numbersRef.current[i] = node;
                }}
              >
                {metric.display}
              </p>
              <p className="glance-slide__label">{metric.label}</p>
            </div>
          ))}
        </div>

        <hr className="glance-slide__divider" data-reveal-hline aria-hidden="true" />
      </div>
    </SlideWrapper>
  );
}
