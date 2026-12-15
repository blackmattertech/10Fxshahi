import { useEffect, useRef } from "react";
import { CalendarDays, Layers } from "lucide-react";
import { prefersReducedMotion } from "../animations/gsapConfig";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import {
  GLANCE_HERITAGE_POINTS,
  GLANCE_METRICS,
} from "../content/glanceMetrics";
import "../styles/glance-slide.css";

const HERITAGE_ICONS = [CalendarDays, Layers];

function formatMetricValue(metric, current) {
  const rounded = Math.round(current);
  return metric.suffix ? `${rounded}${metric.suffix}` : String(rounded);
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

export default function GlanceSlide({ index, currentIndex }) {
  const isActive = index === currentIndex;
  const metricsRootRef = useRef(null);
  const rafRef = useRef([]);

  useEffect(() => {
    rafRef.current.forEach((id) => cancelAnimationFrame(id));
    rafRef.current = [];

    const valueEls = metricsRootRef.current?.querySelectorAll("[data-glance-value]");
    if (!valueEls?.length) return undefined;

    if (!isActive) {
      valueEls.forEach((el, i) => {
        const metric = GLANCE_METRICS[i];
        if (metric) el.textContent = metric.display;
      });
      return undefined;
    }

    const reduce = prefersReducedMotion();

    valueEls.forEach((el, i) => {
      const metric = GLANCE_METRICS[i];
      if (!metric) return;

      if (reduce) {
        el.textContent = metric.display;
        return;
      }

      const from = metric.animateFrom ?? 0;
      const to = metric.value;
      const duration = metric.value > 100 ? 1200 : 1350;
      const delay = 350 + i * 100;
      const startAt = performance.now() + delay;

      el.textContent = formatMetricValue(metric, from);

      const tick = (now) => {
        if (now < startAt) {
          rafRef.current[i] = requestAnimationFrame(tick);
          return;
        }

        const progress = Math.min(1, (now - startAt) / duration);
        const value = from + (to - from) * easeOutCubic(progress);
        el.textContent =
          progress >= 1 ? metric.display : formatMetricValue(metric, value);

        if (progress < 1) {
          rafRef.current[i] = requestAnimationFrame(tick);
        }
      };

      rafRef.current[i] = requestAnimationFrame(tick);
    });

    return () => {
      rafRef.current.forEach((id) => cancelAnimationFrame(id));
      rafRef.current = [];
    };
  }, [isActive]);

  return (
    <SlideWrapper id="glance" index={index} currentIndex={currentIndex}>
      <div className="glance-slide">
        <div className="glance-slide__top">
          <div className="glance-slide__intro">
            <Eyebrow accent className="glance-slide__eyebrow">
              Ten Fabrics at a Glance
            </Eyebrow>
            <Headline className="glance-slide__headline">
              Built on Heritage.
              <br />
              Positioned for Growth.
            </Headline>
            <Lede className="glance-slide__lede">
              A family manufacturing foundation, evolving into an international
              apparel business.
            </Lede>
            <span className="glance-slide__rule" aria-hidden="true" data-reveal />
          </div>

          <aside className="glance-slide__heritage" data-reveal>
            <h2 className="glance-slide__heritage-title">Afoi Marosis Company</h2>
            <p className="glance-slide__heritage-label">
              Our Manufacturing Heritage
            </p>
            <ul className="glance-slide__heritage-list">
              {GLANCE_HERITAGE_POINTS.map((point, i) => {
                const Icon = HERITAGE_ICONS[i];
                return (
                  <li key={point.id} className="glance-slide__heritage-item">
                    <span className="glance-slide__heritage-icon" aria-hidden="true">
                      <Icon size={23} strokeWidth={2.1} />
                    </span>
                    <p>
                      {point.lead}
                      <strong>{point.emphasis}</strong>
                      {point.rest}
                    </p>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <div
          className="glance-slide__metrics"
          aria-label="Key company metrics"
          ref={metricsRootRef}
        >
          {GLANCE_METRICS.map((metric) => (
            <div key={metric.id} className="glance-slide__metric" data-reveal>
              <span className="glance-slide__accent" aria-hidden="true" />
              <p className="glance-slide__value" data-glance-value>
                {metric.display}
              </p>
              <p className="glance-slide__label">{metric.label}</p>
              {metric.sublabel ? (
                <p className="glance-slide__sublabel">{metric.sublabel}</p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}
