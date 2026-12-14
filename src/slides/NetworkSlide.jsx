import {
  Building2,
  Factory,
  Layers,
  Shirt,
  ShoppingBag,
  Users,
} from "lucide-react";
import { Eyebrow, Headline, Lede } from "../components/AnimatedText";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/network-slide.css";

const NETWORK_CARDS = [
  {
    icon: Shirt,
    label: "Leading Fashion Brands & Apparel Companies",
  },
  {
    icon: ShoppingBag,
    label: "Major Sportswear & Lifestyle Retailers",
  },
  {
    icon: Factory,
    label: "Garment Manufacturers & Wholesalers",
  },
  {
    icon: Layers,
    label: "Purchasing & Product Development Departments",
  },
  {
    icon: Building2,
    label: "Corporate & Institutional Customers",
  },
  {
    icon: Users,
    label: "Key Decision-Makers in the Greek Apparel Industry",
  },
];

export default function NetworkSlide({ index, currentIndex }) {
  return (
    <SlideWrapper id="network" index={index} currentIndex={currentIndex}>
      <div className="network-slide">
        <div className="network-slide__copy">
          <Eyebrow accent className="network-slide__eyebrow">
            OUR NETWORK
          </Eyebrow>
          <Headline className="network-slide__headline">
            Established Commercial Network.
          </Headline>
          <Lede className="network-slide__lede">
            Active commercial relationships and production collaborations across
            the Greek apparel, sportswear and retail industries.
          </Lede>

          <span className="network-slide__rule" aria-hidden="true" data-reveal />

          <div className="network-slide__callout" data-reveal>
            <span className="network-slide__callout-icon" aria-hidden="true">
              <Users size={22} strokeWidth={1.5} />
            </span>
            <p>
              Direct access to a wide and established network in the Greek apparel
              industry.
            </p>
          </div>
        </div>

        <div className="network-slide__grid">
          {NETWORK_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.label} className="network-slide__card" data-reveal>
                <span className="network-slide__icon-wrap" aria-hidden="true">
                  <Icon size={30} strokeWidth={2.25} />
                </span>
                <h3 className="network-slide__card-label">{card.label}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </SlideWrapper>
  );
}
