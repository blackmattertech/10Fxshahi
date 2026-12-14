import { Factory, Handshake, Layers, TrendingUp } from "lucide-react";
import { images } from "../assets/images";
import { Eyebrow, Headline } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/closing-slide.css";

const CLOSING_POINTS = [
  {
    icon: Factory,
    text: "Ten Fabrics brings together its manufacturing heritage, an operational commercial presence in Greece, established industry relationships and a technology-enabled business model.",
  },
  {
    icon: Handshake,
    text: "We believe that combining these strengths with Shahi Exports' manufacturing capabilities and global experience can create meaningful, long-term growth opportunities.",
  },
  {
    icon: TrendingUp,
    text: "We invite Shahi Exports to explore a strategic partnership with Ten Fabrics, beginning with Greece and expanding to wider European markets.",
  },
];

export default function ClosingSlide({ index, currentIndex }) {
  return (
    <SlideWrapper id="closing" index={index} currentIndex={currentIndex}>
      <div className="closing-slide">
        <div className="closing-slide__copy">
          <Eyebrow accent className="closing-slide__eyebrow">
            10 Partnership Proposal
          </Eyebrow>

          <Headline className="closing-slide__headline">
            A <span className="closing-slide__accent">Shared</span> Chapter in
            Global Apparel Growth.
          </Headline>

          <ul className="closing-slide__points">
            {CLOSING_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <li key={point.text} className="closing-slide__point" data-reveal>
                  <span className="closing-slide__point-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2.1} />
                  </span>
                  <p>{point.text}</p>
                </li>
              );
            })}
          </ul>

          <aside className="closing-slide__callout" data-reveal>
            <span className="closing-slide__callout-icon" aria-hidden="true">
              <Layers size={22} strokeWidth={2.1} />
            </span>
            <p>
              Not simply a manufacturing arrangement. A long-term partnership
              built for shared growth.
            </p>
          </aside>

          <div className="closing-slide__mark" data-reveal>
            <p className="closing-slide__brand">Ten Fabrics E.E.</p>
            <p className="closing-slide__loc">Athens, Greece</p>
          </div>
        </div>

        <div className="closing-slide__visual" data-reveal-image>
          <img
            src={images.closingVisual}
            alt="Greece × India strategic partnership proposal"
            loading="lazy"
          />
        </div>
      </div>
    </SlideWrapper>
  );
}
