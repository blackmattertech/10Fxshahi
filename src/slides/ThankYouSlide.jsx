import { MapPin } from "lucide-react";
import { images } from "../assets/images";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/thankyou-slide.css";

const BLACKMATTER_URL = "https://www.blackmattertech.com";

export default function ThankYouSlide({ index, currentIndex }) {
  return (
    <SlideWrapper id="thankyou" index={index} currentIndex={currentIndex}>
      <div className="thankyou-slide">
        <div className="thankyou-slide__main">
          <div className="thankyou-slide__copy">
            <Headline className="thankyou-slide__headline">
              <span className="thankyou-slide__accent">Thank</span> You.
            </Headline>

            <Lede className="thankyou-slide__lede">
              Building Partnerships. Creating Opportunities. Growing Together.
            </Lede>

            <Eyebrow accent className="thankyou-slide__pill">
              Strategic Partnership Proposal
            </Eyebrow>

            <p className="thankyou-slide__pair" data-reveal>
              Greece × India
            </p>

            <div className="thankyou-slide__founder" data-reveal>
              <img
                className="thankyou-slide__avatar"
                src={images.founderPortrait}
                alt="Alexandros Marosis"
                loading="lazy"
              />
              <div className="thankyou-slide__founder-meta">
                <p className="thankyou-slide__founder-name">Alexandros Marosis</p>
                <p className="thankyou-slide__founder-role">
                  Founder | Ten Fabrics E.E.
                </p>
                <p className="thankyou-slide__founder-loc">
                  <MapPin size={14} strokeWidth={2.1} aria-hidden="true" />
                  Athens, Greece
                </p>
              </div>
            </div>
          </div>

          <div className="thankyou-slide__visual" data-reveal-image>
            <img
              src={images.thankYouVisual}
              alt="Folded Ten Fabrics textiles"
              loading="lazy"
            />
          </div>
        </div>

        <footer className="thankyou-slide__partner" data-reveal>
          <p className="thankyou-slide__partner-label">Technology Partner</p>
          <span className="thankyou-slide__partner-rule" aria-hidden="true" />

          <a
            className="thankyou-slide__partner-brand"
            href={BLACKMATTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BlackMatter Technologies Private Limited — visit blackmattertech.com"
          >
            <img
              src={images.blackmatterLogo}
              alt=""
              className="thankyou-slide__partner-mark"
            />
            <span className="thankyou-slide__partner-name">
              BlackMatter<sup>®</sup> Technologies Private Limited
            </span>
          </a>

          <div className="thankyou-slide__partner-meta">
            <p className="thankyou-slide__partner-loc">
              <MapPin size={14} strokeWidth={2.1} aria-hidden="true" />
              Bangalore, India
            </p>
            <p className="thankyou-slide__partner-tagline">
              Transforming Chaos into Systems.
            </p>
          </div>
        </footer>
      </div>
    </SlideWrapper>
  );
}
