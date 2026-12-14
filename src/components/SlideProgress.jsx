import { useEffect, useRef } from "react";

export default function SlideProgress({ slides, currentIndex, onSelect }) {
  const activeRef = useRef(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [currentIndex]);

  return (
    <nav className="slide-progress" aria-label="Slide progress">
      {slides.map((slide, index) => {
        const isActive = index === currentIndex;
        const number = String(index + 1).padStart(2, "0");
        return (
          <span key={slide.id} style={{ display: "contents" }}>
            {index > 0 ? (
              <span className="slide-progress__sep" aria-hidden="true">
                —
              </span>
            ) : null}
            <button
              type="button"
              ref={isActive ? activeRef : null}
              className={`slide-progress__item${isActive ? " is-active" : ""}`}
              onClick={() => onSelect(index)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Go to slide ${number}: ${slide.title}`}
            >
              <span>{number}</span>
            </button>
          </span>
        );
      })}
    </nav>
  );
}
