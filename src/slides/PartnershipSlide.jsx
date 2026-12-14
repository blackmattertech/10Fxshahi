import {
  Award,
  ChevronRight,
  Factory,
  Handshake,
  Layers,
  Package,
  Presentation,
  RefreshCw,
  Search,
  Settings2,
  Target,
  TrendingUp,
  UserSearch,
  Users,
} from "lucide-react";
import { gsap } from "../animations/gsapConfig";
import {
  FORWARD_STEPS,
  OPPORTUNITY_HIGHLIGHTS,
  PARTNERSHIP_PAGES,
  SCOPE_TILES,
} from "../content/partnership";
import { useVerticalSectionPages } from "../hooks/useVerticalSectionPages";
import SlideWrapper from "../components/SlideWrapper";
import "../styles/partnership-slide.css";

const SCOPE_ICONS = [
  Handshake,
  Users,
  Presentation,
  UserSearch,
  Target,
  Settings2,
  Layers,
  RefreshCw,
];

const FORWARD_ICONS = [Search, Users, Factory, Package, TrendingUp];
const HIGHLIGHT_ICONS = [Handshake, Factory, Layers];

export default function PartnershipSlide({
  index,
  currentIndex,
  activePage = 0,
  onPageChange,
}) {
  const isActive = index === currentIndex;
  const { scrollerRef, pageRefs, goToPage } = useVerticalSectionPages({
    isActive,
    pageCount: PARTNERSHIP_PAGES.length,
    onPageChange,
    animatePage: animatePartnershipPage,
  });

  const progress =
    PARTNERSHIP_PAGES.length > 1
      ? activePage / (PARTNERSHIP_PAGES.length - 1)
      : 0;

  return (
    <SlideWrapper
      id="partnership"
      index={index}
      currentIndex={currentIndex}
      flush
      className="partnership-slide"
    >
      <div className="partnership-section">
        <nav
          className="partnership-section__rail"
          aria-label="Section 07 pages"
          hidden={!isActive}
        >
          <div className="partnership-section__progress" aria-hidden="true">
            <span style={{ transform: `scaleY(${Math.max(0.08, progress)})` }} />
          </div>
          {PARTNERSHIP_PAGES.map((page, i) => (
            <button
              key={page.id}
              type="button"
              className={`partnership-section__dot${activePage === i ? " is-active" : ""}`}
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
          className="partnership-section__scroller"
          data-vertical-section=""
          aria-label="Strategic partnership section"
        >
          <section
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
            className="partnership-page"
            data-vertical-page="0"
            aria-label="07.1 The Opportunity"
          >
            <OpportunityPage />
          </section>

          <section
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
            className="partnership-page"
            data-vertical-page="1"
            aria-label="07.2 Partnership Scope"
          >
            <ScopePage />
          </section>

          <section
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
            className="partnership-page"
            data-vertical-page="2"
            aria-label="07.3 The Way Forward"
          >
            <ForwardPage />
          </section>
        </div>
      </div>
    </SlideWrapper>
  );
}

function OpportunityPage() {
  return (
    <div className="ps-opportunity">
      <div className="ps-opportunity__copy">
        <p className="ps-pill" data-ps-reveal>
          07.1 | Strategic Partnership
        </p>
        <h1 className="ps-headline" data-ps-reveal-mask>
          <span>A Commercial Gateway to Europe.</span>
        </h1>
        <p className="ps-subhead" data-ps-reveal>
          A proposed long-term partnership with Shahi Exports.
        </p>
        <p className="ps-body" data-ps-reveal>
          Ten Fabrics recognizes the opportunity to support Shahi Exports in
          strengthening and expanding its commercial presence within the European
          apparel market.
        </p>
        <p className="ps-body" data-ps-reveal>
          By leveraging Shahi&apos;s extensive manufacturing capabilities,
          international experience and established portfolio of globally recognized
          brands, we aim to develop new commercial opportunities, initially within
          Greece and progressively across the wider European market.
        </p>
      </div>

      <div className="ps-opportunity__visual">
        <div className="ps-highlights">
          {OPPORTUNITY_HIGHLIGHTS.map((item, i) => {
            const Icon = HIGHLIGHT_ICONS[i];
            return (
              <article key={item.title} className="ps-highlight" data-ps-reveal>
                <span className="ps-highlight__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ScopePage() {
  return (
    <div className="ps-scope">
      <div className="ps-scope__copy">
        <p className="ps-pill" data-ps-reveal>
          07.2 | Partnership Scope
        </p>
        <h1 className="ps-headline" data-ps-reveal-mask>
          <span>How the Partnership Creates Value.</span>
        </h1>
        <p className="ps-subhead" data-ps-reveal>
          A commercial, long-term collaboration to build Shahi&apos;s presence and
          growth in the European market.
        </p>
        <figure className="ps-scope__photo" data-ps-image>
          <img
            src="/images/cara2/01-athens-showroom-main.webp"
            alt="European commercial presence in Athens"
            loading="lazy"
          />
          <figcaption>European market · Athens</figcaption>
        </figure>
      </div>

      <div className="ps-scope__grid">
        {SCOPE_TILES.map((tile, i) => {
          const Icon = SCOPE_ICONS[i];
          return (
            <article key={tile.title} className="ps-tile" data-ps-tile>
              <span className="ps-tile__icon" aria-hidden="true">
                <Icon size={24} strokeWidth={2.15} />
              </span>
              <h3>{tile.title}</h3>
              <p>{tile.body}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function ForwardPage() {
  return (
    <div className="ps-forward">
      <div className="ps-forward__intro">
        <p className="ps-pill" data-ps-reveal>
          07.3 | The Way Forward
        </p>
        <h1 className="ps-headline" data-ps-reveal-mask>
          <span>From European Demand to Manufacturing Opportunities.</span>
        </h1>
      </div>

      <div className="ps-steps" data-ps-steps>
        <span className="ps-steps__line" data-ps-hline aria-hidden="true" />
        {FORWARD_STEPS.map((step, i) => {
          const Icon = FORWARD_ICONS[i];
          return (
            <div key={step.num} className="ps-step" data-ps-step>
              {i < FORWARD_STEPS.length - 1 ? (
                <span className="ps-step__arrow" aria-hidden="true">
                  <ChevronRight size={16} strokeWidth={2} />
                </span>
              ) : null}
              <span className="ps-step__num">{step.num}</span>
              <span className="ps-step__icon" aria-hidden="true">
                <Icon size={26} strokeWidth={2.15} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          );
        })}
      </div>

      <aside className="ps-closing" data-ps-reveal>
        <span className="ps-closing__icon" aria-hidden="true">
          <Award size={28} strokeWidth={2.1} />
        </span>
        <p>
          Building a sustainable European business channel through long-term
          manufacturing and commercial collaboration.
        </p>
      </aside>
    </div>
  );
}

function animatePartnershipPage(page, pageIndex, reduce) {
  const reveals = page.querySelectorAll("[data-ps-reveal]");
  const masks = page.querySelectorAll("[data-ps-reveal-mask] > span");
  const images = page.querySelectorAll("[data-ps-image]");
  const tiles = page.querySelectorAll("[data-ps-tile]");
  const steps = page.querySelectorAll("[data-ps-step]");
  const hLine = page.querySelector("[data-ps-hline]");

  if (reduce) {
    gsap.set([reveals, images, tiles, steps], { clearProps: "all", opacity: 1, y: 0, scale: 1 });
    gsap.set(masks, { clearProps: "all", yPercent: 0 });
    if (hLine) gsap.set(hLine, { clearProps: "all", scaleX: 1 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (masks.length) {
    gsap.set(masks, { yPercent: 110 });
    tl.to(masks, { yPercent: 0, duration: 0.85, stagger: 0.06 }, 0.05);
  }

  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 20 });
    tl.to(reveals, { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 }, 0.1);
  }

  if (images.length) {
    gsap.set(images, { opacity: 0, clipPath: "inset(12% 12% 12% 12% round 24px)" });
    tl.to(
      images,
      {
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        duration: 1,
        stagger: 0.1,
      },
      0.15
    );
  }

  if (pageIndex === 1 && tiles.length) {
    gsap.set(tiles, { opacity: 0, y: 18, scale: 0.96 });
    tl.to(
      tiles,
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.06 },
      0.2
    );
  }

  if (pageIndex === 2) {
    if (hLine) {
      gsap.set(hLine, { scaleX: 0, transformOrigin: "left center" });
      tl.to(hLine, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, 0.2);
    }
    if (steps.length) {
      gsap.set(steps, { opacity: 0, y: 16 });
      tl.to(steps, { opacity: 1, y: 0, duration: 0.55, stagger: 0.1 }, 0.25);
    }
  }
}
