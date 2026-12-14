import { Box, Layers, Settings2 } from "lucide-react";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import ManufacturingMap from "../components/ManufacturingMap";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/manufacturing-slide.css";

const SUPPORT_FEATURES = [
  { icon: Settings2, label: "Commercial Support" },
  { icon: Layers, label: "Technical Expertise" },
  { icon: Box, label: "Product Development" },
];

export default function ManufacturingSlide({ index, currentIndex }) {
  return (
    <SlideWrapper id="manufacturing" index={index} currentIndex={currentIndex}>
      <div className="mfg-slide">
        <div className="mfg-slide__copy">
          <Eyebrow accent className="mfg-slide__eyebrow">
            INTERNATIONAL MANUFACTURING & SOURCING
          </Eyebrow>
          <Headline className="mfg-slide__headline">
            An International Manufacturing & Sourcing Network.
          </Headline>
          <Lede className="mfg-slide__lede">
            Ten Fabrics maintains manufacturing and sourcing relationships across
            Greece, Turkey and Bangladesh, with a strategic objective to expand its
            capabilities through partnerships with leading Indian manufacturers.
          </Lede>
          <Lede className="mfg-slide__lede">
            We aim to connect European customer requirements with suitable
            international manufacturing capabilities — bridging commercial
            expectations and production realities.
          </Lede>

          <div className="mfg-slide__features" data-reveal>
            {SUPPORT_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="mfg-slide__feature">
                  <span className="mfg-slide__feature-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2.35} />
                  </span>
                  <span className="mfg-slide__feature-label">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mfg-slide__visual">
          <ManufacturingMap />

          <div className="mfg-slide__expertise" data-reveal>
            <h2 className="mfg-slide__expertise-title">Our Product Expertise</h2>
            <div className="mfg-slide__expertise-frame">
              <img
                className="mfg-slide__expertise-image"
                src="/images/cara2/product-expertise-grid.png"
                alt="Product expertise across casualwear, sportswear, activewear, denim, woven garments, underwear, knitwear, and corporate apparel"
                draggable={false}
                data-reveal-image
              />
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
}
