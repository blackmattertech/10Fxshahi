import {
  ArrowRight,
  BarChart3,
  Factory,
  Globe2,
  Handshake,
  Users,
} from "lucide-react";
import { images } from "../assets/images";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import { EXPANSION_HIGHLIGHTS, EXPANSION_PHASES } from "../content/slides";
import "../styles/expansion-slide.css";

const HIGHLIGHT_ICONS = [Handshake, Factory, Globe2];
const PHASE_ICONS = [Handshake, Factory, Users, BarChart3];

export default function ExpansionSlide({ index, currentIndex }) {
  return (
    <SlideWrapper id="expansion" index={index} currentIndex={currentIndex}>
      <div className="exp-slide">
        <div className="exp-slide__top">
          <div className="exp-slide__copy">
            <Eyebrow accent className="exp-slide__eyebrow">
              European Expansion Strategy
            </Eyebrow>
            <Headline className="exp-slide__headline">
              Establish in Greece. Scale Across Europe.
            </Headline>
            <Lede className="exp-slide__lede">
              A staged growth plan beginning with a commercial base in Greece,
              then expanding across Europe through a proposed strategic
              partnership with Shahi Exports.
            </Lede>

            <div className="exp-slide__highlights" data-reveal>
              {EXPANSION_HIGHLIGHTS.map((label, i) => {
                const Icon = HIGHLIGHT_ICONS[i];
                return (
                  <div key={label} className="exp-slide__highlight">
                    <span className="exp-slide__highlight-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.2} />
                    </span>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="exp-slide__visual" data-reveal-image>
            <img
              src={images.expansionVisual}
              alt="Europe–India corridor: manufacturing scale in India connected to Greece as commercial hub"
              loading="lazy"
            />
          </div>
        </div>

        <div className="exp-slide__roadmap" data-reveal>
          {EXPANSION_PHASES.map((phase, i) => {
            const Icon = PHASE_ICONS[i];
            return (
              <div key={phase.num} className="exp-slide__phase-wrap">
                <article className="exp-slide__phase">
                  <div className="exp-slide__phase-top">
                    <span className="exp-slide__phase-pill">{phase.num}</span>
                    <span className="exp-slide__phase-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2.15} />
                    </span>
                  </div>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                </article>

                {i < EXPANSION_PHASES.length - 1 ? (
                  <span className="exp-slide__phase-arrow" aria-hidden="true">
                    <ArrowRight size={14} strokeWidth={2.25} />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </SlideWrapper>
  );
}
