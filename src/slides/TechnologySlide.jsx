import {
  ArrowRight,
  Check,
  Handshake,
  Layers,
  Monitor,
  Store,
} from "lucide-react";
import { images } from "../assets/images";
import { gsap } from "../animations/gsapConfig";
import {
  CREATOR_FEATURES,
  D2C_FEATURES,
  HYBRID_PILLARS,
  TECHNOLOGY_PAGES,
} from "../content/technology";
import { useVerticalSectionPages } from "../hooks/useVerticalSectionPages";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/technology-slide.css";

const HYBRID_ICONS = [Store, Handshake, Monitor];
const HYBRID_IMAGES = [
  {
    src: images.showroom01,
    alt: "Ten Fabrics Athens showroom",
  },
  {
    src: images.showroom02,
    alt: "Product presentation and sample discussion",
  },
  {
    src: images.hybridDigitalVisual,
    alt: "Ten Fabrics OS across laptop, tablet and phone",
  },
];

function animateTechnologyPage(page, _pageIndex, reduce) {
  const reveals = page.querySelectorAll("[data-tech-reveal]");
  const masks = page.querySelectorAll("[data-tech-reveal-mask] > span");
  const imagesEls = page.querySelectorAll("[data-tech-image]");

  if (reduce) {
    gsap.set([reveals, imagesEls], { clearProps: "all", opacity: 1, y: 0, scale: 1 });
    gsap.set(masks, { clearProps: "all", yPercent: 0 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (masks.length) {
    gsap.set(masks, { yPercent: 110 });
    tl.to(masks, { yPercent: 0, duration: 0.8, stagger: 0.05 }, 0.05);
  }

  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 18 });
    tl.to(reveals, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06 }, 0.1);
  }

  if (imagesEls.length) {
    gsap.set(imagesEls, { opacity: 0, scale: 1.04 });
    tl.to(
      imagesEls,
      { opacity: 1, scale: 1, duration: 0.85, stagger: 0.08 },
      0.12
    );
  }
}

export default function TechnologySlide({
  index,
  currentIndex,
  activePage = 0,
  onPageChange,
}) {
  const isActive = index === currentIndex;
  const { scrollerRef, pageRefs, goToPage } = useVerticalSectionPages({
    isActive,
    pageCount: TECHNOLOGY_PAGES.length,
    onPageChange,
    animatePage: animateTechnologyPage,
  });

  const progress =
    TECHNOLOGY_PAGES.length > 1
      ? activePage / (TECHNOLOGY_PAGES.length - 1)
      : 0;

  return (
    <SlideWrapper
      id="technology"
      index={index}
      currentIndex={currentIndex}
      flush
      className="technology-slide"
    >
      <div className="tech-section">
        <nav
          className="tech-section__rail"
          aria-label="Section 08 pages"
          hidden={!isActive}
        >
          <div className="tech-section__progress" aria-hidden="true">
            <span style={{ transform: `scaleY(${Math.max(0.08, progress)})` }} />
          </div>
          {TECHNOLOGY_PAGES.map((page, i) => (
            <button
              key={page.id}
              type="button"
              className={`tech-section__dot${activePage === i ? " is-active" : ""}`}
              onClick={() => goToPage(i)}
              aria-label={`${page.label} ${page.title}`}
              aria-current={activePage === i ? "true" : undefined}
            >
              {page.label}
            </button>
          ))}
        </nav>

        <div
          ref={scrollerRef}
          className="tech-section__scroller"
          data-vertical-section=""
          aria-label="Digital innovation section"
        >
          <section
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
            className="tech-page"
            data-vertical-page="0"
            aria-label="08.1 Hybrid Business Model"
          >
            <HybridPage />
          </section>

          <section
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
            className="tech-page"
            data-vertical-page="1"
            aria-label="08.2 Own D2C Brand"
          >
            <ChannelPage
              pill="08.2 | Own D2C Brand"
              headline="Build Ten Fabrics’ Direct Consumer Presence."
              lede="A branded digital storefront that turns Ten Fabrics products into a direct consumer business — extending reach beyond traditional wholesale channels."
              image={images.osB2c}
              imageAlt="Ten Fabrics direct-to-consumer storefront"
              features={D2C_FEATURES}
              closing="Own brand. Own customers. Own digital commerce."
            />
          </section>

          <section
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
            className="tech-page"
            data-vertical-page="2"
            aria-label="08.3 Creator-Led Sales"
          >
            <ChannelPage
              pill="08.3 | Creator-Led Sales"
              headline="Enable Others to Sell Ten Fabrics Products."
              lede="A creator network that multiplies distribution — independent storefronts, customisation and promotion powered by Ten Fabrics OS."
              image={images.osCreators}
              imageAlt="10F Creators portal with apparel samples"
              features={CREATOR_FEATURES}
              closing="More sellers. More reach. More recurring digital sales."
              visualFit="contain"
            />
          </section>

          <section
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
            className="tech-page"
            data-vertical-page="3"
            aria-label="08.4 Additional Routes to Market"
          >
            <RoutesPage />
          </section>
        </div>
      </div>
    </SlideWrapper>
  );
}

function HybridPage() {
  return (
    <div className="tech-hybrid">
      <div className="tech-hybrid__intro">
        <p className="tech-pill" data-tech-reveal>
          08.1 | Hybrid Business Model
        </p>
        <h1 className="tech-headline" data-tech-reveal-mask>
          <span>Industry Experience. Digital Possibilities. One Connected Business.</span>
        </h1>
        <p className="tech-lede" data-tech-reveal>
          A hybrid business model combining established commercial relationships,
          physical infrastructure and proprietary technology to support
          international expansion.
        </p>
      </div>

      <div className="tech-hybrid__pillars" aria-label="Hybrid business model">
        {HYBRID_PILLARS.map((pillar, i) => {
          const Icon = HYBRID_ICONS[i];
          const image = HYBRID_IMAGES[i];
          return (
            <div key={pillar.num} className="tech-hybrid__pillar-wrap">
              <article className="tech-hybrid__pillar" data-tech-reveal>
                <div className="tech-hybrid__media" data-tech-image>
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading={i === 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>
                <div className="tech-hybrid__meta">
                  <span className="tech-hybrid__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2.15} />
                  </span>
                  <div>
                    <h3>
                      {pillar.num}. {pillar.title}
                    </h3>
                    <p>{pillar.body}</p>
                  </div>
                </div>
              </article>

              {i < HYBRID_PILLARS.length - 1 ? (
                <span className="tech-hybrid__connector" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={2.25} />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <aside className="tech-hybrid__closing" data-tech-reveal>
        <span className="tech-hybrid__closing-icon" aria-hidden="true">
          <Layers size={22} strokeWidth={2.15} />
        </span>
        <span className="tech-hybrid__closing-rule" aria-hidden="true" />
        <p>
          A Connected Hybrid Business Model — Built for International Expansion.
        </p>
      </aside>
    </div>
  );
}

function ChannelPage({
  pill,
  headline,
  lede,
  image,
  imageAlt,
  features,
  closing,
  visualFit = "cover",
}) {
  const isHeroVisual = visualFit === "contain";

  return (
    <div
      className={
        isHeroVisual ? "tech-channel tech-channel--hero-visual" : "tech-channel"
      }
    >
      <div className="tech-channel__copy">
        <p className="tech-pill" data-tech-reveal>
          {pill}
        </p>
        <h1 className="tech-headline" data-tech-reveal-mask>
          <span>{headline}</span>
        </h1>
        <p className="tech-lede" data-tech-reveal>
          {lede}
        </p>

        <ul className="tech-channel__features" data-tech-reveal>
          {features.map((item) => (
            <li key={item}>
              <span className="tech-channel__check" aria-hidden="true">
                <Check size={16} strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <aside className="tech-channel__closing" data-tech-reveal>
          {closing}
        </aside>
      </div>

      <div
        className={
          isHeroVisual
            ? "tech-channel__visual tech-channel__visual--contain"
            : "tech-channel__visual"
        }
        data-tech-image
      >
        <img src={image} alt={imageAlt} loading="eager" decoding="async" />
      </div>
    </div>
  );
}

function RoutesPage() {
  return (
    <div className="tech-routes">
      <p className="tech-pill" data-tech-reveal>
        08.4 | Additional Routes to Market
      </p>
      <p className="tech-routes__statement" data-tech-reveal-mask>
        <span>
          By combining direct digital commerce with a network of independent
          creators, Ten Fabrics is building additional routes to market —
          increasing product exposure, customer reach and long-term revenue
          potential.
        </span>
      </p>
    </div>
  );
}
