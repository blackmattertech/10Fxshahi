import { ArrowRight } from "lucide-react";
import { images } from "../assets/images";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import ImageReveal from "../components/ImageReveal";
import SlideWrapper from "../components/SlideWrapper";

export default function HeroSlide({ index, currentIndex, onStart }) {
  return (
    <SlideWrapper id="hero" index={index} currentIndex={currentIndex}>
      <div className="slide-grid slide-grid--split">
        <div className="slide-copy">
          <Eyebrow>Ten Fabrics E.E. · Athens, Greece</Eyebrow>

          <Headline>
            Connecting European Markets with Global Manufacturing Excellence.
          </Headline>

          <Lede>
            A new generation of apparel business built on manufacturing heritage,
            established commercial relationships and international partnerships.
          </Lede>

          <div className="partner-banner" data-reveal>
            <span className="pill pill--accent">Strategic Partnership Proposal</span>
            <span className="partner-banner__pair">Ten Fabrics E.E. × Shahi Exports</span>
            <span className="partner-banner__geo">Greece × India</span>
          </div>

          <div className="hero-actions" data-reveal>
            <button type="button" className="cta-btn" onClick={onStart}>
              Start Presentation
              <ArrowRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="slide-visual">
          {images.showroomHero ? (
            <ImageReveal
              src={images.showroomHero}
              alt="Ten Fabrics showroom, Athens"
              caption="Showroom · Athens"
              loading="eager"
              fetchPriority="high"
            />
          ) : (
            <div className="visual-panel" data-reveal-image>
              <div className="visual-panel__grid" aria-hidden="true" />
              <div className="visual-panel__frame" aria-hidden="true" />
              <div className="visual-panel__meta">
                <p className="visual-panel__title">Athens Showroom</p>
                <p className="visual-panel__sub">Headquarters · Greece</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWrapper>
  );
}
