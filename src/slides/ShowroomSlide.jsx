import {
  ClipboardList,
  Handshake,
  Layers,
  MessagesSquare,
  Presentation,
  Tag,
  Users,
} from "lucide-react";
import { images } from "../assets/images";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/showroom-slide.css";

const CAPABILITIES = [
  { icon: Handshake, label: "Direct B2B Sales" },
  { icon: Users, label: "Customer Relationship Development" },
  { icon: Presentation, label: "Product Presentations" },
  { icon: Layers, label: "Sampling Coordination" },
  { icon: Tag, label: "Private-Label Development" },
  { icon: MessagesSquare, label: "Commercial Negotiations" },
  { icon: ClipboardList, label: "Order Coordination" },
];

const GALLERY = [
  {
    key: "primary",
    src: images.showroom01,
    alt: "Athens showroom — primary view",
    caption: "Athens Showroom — Primary View",
    className: "showroom-slide__shot--primary",
  },
  {
    key: "presentation",
    src: images.showroom02,
    alt: "Athens showroom — presentation space",
    caption: "Presentation Space",
    className: "showroom-slide__shot--side",
  },
  {
    key: "commercial",
    src: images.showroom03,
    alt: "Athens showroom — commercial floor",
    caption: "Commercial Floor",
    className: "showroom-slide__shot--side",
  },
];

function GalleryShot({ src, alt, caption, className }) {
  return (
    <figure className={`showroom-slide__shot ${className}`.trim()} data-reveal-image>
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="showroom-slide__placeholder" role="img" aria-label={alt}>
          <span>Image coming soon</span>
        </div>
      )}
      <figcaption className="showroom-slide__shot-label">{caption}</figcaption>
    </figure>
  );
}

export default function ShowroomSlide({ index, currentIndex }) {
  return (
    <SlideWrapper id="showroom" index={index} currentIndex={currentIndex}>
      <div className="showroom-slide">
        <div className="showroom-slide__copy">
          <Eyebrow accent className="showroom-slide__eyebrow">
            PHYSICAL PRESENCE
          </Eyebrow>
          <Headline className="showroom-slide__headline">
            More Than a Representative. A Local Business Presence.
          </Headline>
          <Lede className="showroom-slide__lede">
            Ten Fabrics operates from its multi-level headquarters and showroom in
            Athens, Greece. Our physical infrastructure enables direct customer
            engagement, product presentations, commercial negotiations and business
            development within the local apparel market.
          </Lede>

          <div className="showroom-slide__capabilities" data-reveal>
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="showroom-slide__card">
                  <span className="showroom-slide__card-icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={2.35} />
                  </span>
                  <h3 className="showroom-slide__card-label">{item.label}</h3>
                </article>
              );
            })}
          </div>
        </div>

        <div className="showroom-slide__visual">
          <div className="showroom-slide__frame">
            <div className="showroom-slide__gallery">
              <GalleryShot {...GALLERY[0]} />
              <div className="showroom-slide__gallery-row">
                <GalleryShot {...GALLERY[1]} />
                <GalleryShot {...GALLERY[2]} />
              </div>
            </div>
          </div>

          <p className="showroom-slide__quote" data-reveal>
            A physical commercial gateway into Greece, supported by existing
            industry relationships and direct business engagement.
          </p>
        </div>
      </div>
    </SlideWrapper>
  );
}
