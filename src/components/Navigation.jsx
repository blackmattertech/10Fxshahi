import { ChevronLeft, ChevronRight } from "lucide-react";
import logo from "../assets/logos/ten-fabrics-logo.png";
import FullscreenButton from "./FullscreenButton";
import SlideProgress from "./SlideProgress";

export default function Navigation({
  slides,
  currentIndex,
  onSelect,
  onPrev,
  onNext,
  isFirst,
  isLast,
  isFullscreen,
  onToggleFullscreen,
  fullscreenSupported,
  subpageLabel = null,
  subpageTotal = null,
}) {
  const current = slides[currentIndex];
  const total = String(slides.length).padStart(2, "0");
  const currentLabel = String(currentIndex + 1).padStart(2, "0");
  const countLabel = subpageLabel
    ? `${subpageLabel} / ${subpageTotal || "07.3"}`
    : null;

  return (
    <>
      <header className="top-nav">
        <div className="top-nav__brand">
          <img className="top-nav__logo" src={logo} alt="Ten Fabrics" />
          <span className="top-nav__brand-text">Ten Fabrics E.E.</span>
        </div>

        <div className="top-nav__center">
          <p className="top-nav__section" title={current?.title}>
            <span className="top-nav__section-full">{current?.title}</span>
            <span className="top-nav__section-short" aria-hidden="true">
              {current?.navTitle || current?.title}
            </span>
          </p>
        </div>

        <div className="top-nav__actions">
          <FullscreenButton
            isFullscreen={isFullscreen}
            onToggle={onToggleFullscreen}
            isSupported={fullscreenSupported}
          />
        </div>
      </header>

      <footer className="bottom-nav">
        <SlideProgress slides={slides} currentIndex={currentIndex} onSelect={onSelect} />

        <div className="bottom-nav__meta">
          <p className="slide-count" aria-live="polite">
            {countLabel ? (
              <strong>{countLabel}</strong>
            ) : (
              <>
                <strong>{currentLabel}</strong> / {total}
              </>
            )}
          </p>

          <div className="arrow-controls">
            <button
              type="button"
              className="nav-btn nav-btn--icon"
              onClick={onPrev}
              disabled={isFirst}
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="nav-btn nav-btn--icon"
              onClick={onNext}
              disabled={isLast}
              aria-label="Next slide"
            >
              <ChevronRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
