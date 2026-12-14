import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Scissors, Users } from "lucide-react";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/heritage-slide.css";

const FEATURES = [
  {
    icon: Scissors,
    title: "Manufacturing Expertise",
    body: "Hands-on production know-how and industry knowledge.",
  },
  {
    icon: Layers,
    title: "Material Understanding",
    body: "Deep familiarity with fabrics, construction and apparel quality.",
  },
  {
    icon: Users,
    title: "Family Heritage",
    body: "A next-generation business built on established Greek manufacturing roots.",
  },
];

/** All images from public/images/cara1/ */
const CAROUSEL_SLOTS = [
  { src: "/images/cara1/01-sewing-machine.webp", alt: "Sewing machine" },
  { src: "/images/cara1/02-fabric-cutting.webp", alt: "Fabric cutting" },
  { src: "/images/cara1/03-fabric-rolls.webp", alt: "Fabric rolls" },
  { src: "/images/cara1/04-garment-collection.webp", alt: "Garment collection" },
  { src: "/images/cara1/05-quality-inspection.webp", alt: "Quality inspection" },
  { src: "/images/cara1/heritage-01.webp", alt: "Heritage photograph 01" },
  { src: "/images/cara1/heritage-02.webp", alt: "Heritage photograph 02" },
  { src: "/images/cara1/heritage-03.webp", alt: "Heritage photograph 03" },
  { src: "/images/cara1/heritage-04.webp", alt: "Heritage photograph 04" },
];

const AUTO_MS = 4000;

function CarouselImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className={`heritage-slide__empty ${className}`.trim()}>Image space</div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function HeritageSlide({ index, currentIndex }) {
  const isActive = index === currentIndex;
  const [active, setActive] = useState(0);
  const pauseRef = useRef(false);
  const total = CAROUSEL_SLOTS.length;

  const goTo = (next) => {
    setActive((next + total) % total);
  };

  useEffect(() => {
    if (!isActive) return undefined;

    const timer = window.setInterval(() => {
      if (pauseRef.current) return;
      setActive((prev) => (prev + 1) % total);
    }, AUTO_MS);

    return () => window.clearInterval(timer);
  }, [isActive, total]);

  const stopBubble = (event) => {
    event.stopPropagation();
  };

  return (
    <SlideWrapper id="heritage" index={index} currentIndex={currentIndex}>
      <div className="heritage-slide">
        <div className="heritage-slide__layout">
          <div className="heritage-slide__copy">
            <Eyebrow accent>OUR HERITAGE</Eyebrow>

            <Headline className="heritage-slide__headline">
              A Legacy in Apparel Manufacturing.
            </Headline>

            <Lede>
              Built on decades of hands-on manufacturing experience and a deep
              understanding of the apparel industry.
            </Lede>

            <div className="heritage-slide__features" data-reveal>
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="heritage-slide__feature">
                    <span className="heritage-slide__icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="heritage-slide__feature-title">{feature.title}</h3>
                      <p className="heritage-slide__feature-body">{feature.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="heritage-slide__gallery"
            data-reveal-image
            onPointerDown={stopBubble}
            onWheel={stopBubble}
            onMouseEnter={() => {
              pauseRef.current = true;
            }}
            onMouseLeave={() => {
              pauseRef.current = false;
            }}
          >
            <div className="heritage-slide__stage" aria-roledescription="carousel">
              {CAROUSEL_SLOTS.map((slot, i) => (
                <div
                  key={slot.src}
                  className={`heritage-slide__slide${i === active ? " is-active" : ""}`}
                  aria-hidden={i !== active}
                >
                  <CarouselImage src={slot.src} alt={slot.alt} />
                </div>
              ))}

              <button
                type="button"
                className="heritage-slide__nav heritage-slide__nav--prev"
                aria-label="Previous heritage image"
                onClick={() => goTo(active - 1)}
              >
                <ChevronLeft size={18} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="heritage-slide__nav heritage-slide__nav--next"
                aria-label="Next heritage image"
                onClick={() => goTo(active + 1)}
              >
                <ChevronRight size={18} strokeWidth={1.75} />
              </button>
            </div>

            <div className="heritage-slide__thumbs" role="tablist" aria-label="Heritage images">
              {CAROUSEL_SLOTS.map((slot, i) => (
                <button
                  key={slot.src}
                  type="button"
                  className={`heritage-slide__thumb${i === active ? " is-active" : ""}`}
                  aria-label={`Show image ${i + 1}`}
                  aria-selected={i === active}
                  onClick={() => goTo(i)}
                >
                  <CarouselImage src={slot.src} alt="" />
                </button>
              ))}
            </div>

            <div className="heritage-slide__dots" aria-hidden="true">
              {CAROUSEL_SLOTS.map((slot, i) => (
                <button
                  key={slot.src}
                  type="button"
                  className={`heritage-slide__dot${i === active ? " is-active" : ""}`}
                  onClick={() => goTo(i)}
                  tabIndex={-1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
}
