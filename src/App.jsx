import { useEffect, useRef, useState } from "react";
import Navigation from "./components/Navigation";
import { PARTNERSHIP_PAGES } from "./content/partnership";
import { SLIDES } from "./content/slides";
import { TECHNOLOGY_PAGES } from "./content/technology";
import { useFullscreen } from "./hooks/useFullscreen";
import { usePresentationNavigation } from "./hooks/usePresentationNavigation";
import ClosingSlide from "./slides/ClosingSlide";
import ExpansionSlide from "./slides/ExpansionSlide";
import GlanceSlide from "./slides/GlanceSlide";
import HeritageSlide from "./slides/HeritageSlide";
import HeroSlide from "./slides/HeroSlide";
import ManufacturingSlide from "./slides/ManufacturingSlide";
import NetworkSlide from "./slides/NetworkSlide";
import PartnershipSlide from "./slides/PartnershipSlide";
import ShowroomSlide from "./slides/ShowroomSlide";
import TechnologySlide from "./slides/TechnologySlide";
import ThankYouSlide from "./slides/ThankYouSlide";
import "./styles/global.css";
import "./styles/presentation.css";

const PARTNERSHIP_INDEX = 6;
const TECHNOLOGY_INDEX = 7;

export default function App() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [partnershipPage, setPartnershipPage] = useState(0);
  const [technologyPage, setTechnologyPage] = useState(0);

  const {
    currentIndex,
    goTo,
    next,
    prev,
    isFirst,
    isLast,
  } = usePresentationNavigation({
    totalSlides: SLIDES.length,
    trackRef,
    containerRef,
  });

  const { isFullscreen, isSupported, toggle, exit } = useFullscreen(containerRef);

  useEffect(() => {
    if (currentIndex !== PARTNERSHIP_INDEX) setPartnershipPage(0);
    if (currentIndex !== TECHNOLOGY_INDEX) setTechnologyPage(0);
  }, [currentIndex]);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") exit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen, exit]);

  const subpage =
    currentIndex === PARTNERSHIP_INDEX
      ? {
          label: PARTNERSHIP_PAGES[partnershipPage]?.label,
          total: PARTNERSHIP_PAGES[PARTNERSHIP_PAGES.length - 1]?.label,
        }
      : currentIndex === TECHNOLOGY_INDEX
        ? {
            label: TECHNOLOGY_PAGES[technologyPage]?.label,
            total: TECHNOLOGY_PAGES[TECHNOLOGY_PAGES.length - 1]?.label,
          }
        : null;

  return (
    <div
      ref={containerRef}
      className={`presentation${isFullscreen ? " is-fullscreen" : ""}`}
      role="application"
      aria-label="Ten Fabrics strategic partnership presentation"
      tabIndex={0}
    >
      <Navigation
        slides={SLIDES}
        currentIndex={currentIndex}
        onSelect={goTo}
        onPrev={prev}
        onNext={next}
        isFirst={isFirst}
        isLast={isLast}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggle}
        fullscreenSupported={isSupported}
        subpageLabel={subpage?.label ?? null}
        subpageTotal={subpage?.total ?? null}
      />

      <div ref={trackRef} className="presentation__track">
        <HeroSlide
          index={0}
          currentIndex={currentIndex}
          onStart={() => goTo(1)}
        />
        <HeritageSlide index={1} currentIndex={currentIndex} />
        <GlanceSlide index={2} currentIndex={currentIndex} />
        <NetworkSlide index={3} currentIndex={currentIndex} />
        <ShowroomSlide index={4} currentIndex={currentIndex} />
        <ManufacturingSlide index={5} currentIndex={currentIndex} />
        <PartnershipSlide
          index={PARTNERSHIP_INDEX}
          currentIndex={currentIndex}
          activePage={partnershipPage}
          onPageChange={setPartnershipPage}
        />
        <TechnologySlide
          index={TECHNOLOGY_INDEX}
          currentIndex={currentIndex}
          activePage={technologyPage}
          onPageChange={setTechnologyPage}
        />
        <ExpansionSlide index={8} currentIndex={currentIndex} />
        <ClosingSlide index={9} currentIndex={currentIndex} />
        <ThankYouSlide index={10} currentIndex={currentIndex} />
      </div>
    </div>
  );
}
