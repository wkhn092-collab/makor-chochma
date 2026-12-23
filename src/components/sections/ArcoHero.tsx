import Script from "next/script";
import { headers } from "next/headers";
import "./arco-hero.css";

/* ——— CONTENT VARIABLES (samples only — edit these) ——— */
const BRAND_NAME = "ARCO";
const NAV_LINKS = ["Apartments", "Architecture", "Location", "Contact"] as const;
const HEADLINE = "The first room is the view.";
const SUBTEXT =
  "Twelve apartments, each built around a single arched window that faces the water.";
const CTA_PRIMARY = "Book a viewing";
const CTA_LINK = "Download the brochure";
const SPECS = [
  { v: "12", l: "apartments" },
  { v: "3 to 5", l: "rooms" },
  { v: "Spring 2028", l: "handover" },
] as const;

/** Cache-bust after arch_assets.py rebuild. */
const ASSET_V = "4";
const ASSETS = {
  exterior: `/images/hero/exterior.jpg?v=${ASSET_V}`,
  frost: `/images/hero/exterior-frost.jpg?v=${ASSET_V}`,
  interior: `/images/hero/interior.png?v=${ASSET_V}`,
  dust: `/images/hero/dust.jpg?v=${ASSET_V}`,
  curtain: `/images/hero/curtain.jpg?v=${ASSET_V}`,
} as const;

/** Split headline into ~2 visual lines for staggered fade-up. */
function headlineLines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 4) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

/**
 * Full-screen layered ARCO arch hero.
 * Static markup + CSS; one vanilla JS file for the rAF parallax loop.
 * Preview: /demo/arco-hero
 */
export async function ArcoHero() {
  const h = await headers();
  const nonce = h.get("x-nonce") ?? undefined;
  const lines = headlineLines(HEADLINE);

  return (
    <>
      <div className="arco-runway" data-arco-runway>
        <section
          className="arco-hero"
          data-arco-hero
          lang="en"
          dir="ltr"
          aria-label={`${BRAND_NAME} apartments`}
        >
          {/* STAGE — locked 16:9 cover */}
          <div className="arco-stage" data-arco-stage>
            {/* z1 exterior */}
            <img
              className="arco-layer arco-exterior"
              data-p="exterior"
              src={ASSETS.exterior}
              alt=""
              aria-hidden="true"
              draggable={false}
            />

            {/* z2 giant brand word — ONE text node (background-clip) */}
            <div
              className="arco-word"
              data-p="word"
              aria-hidden="true"
              style={{ backgroundImage: `url(${ASSETS.frost})` }}
            >
              {BRAND_NAME}
            </div>

            {/* z3 interior — DIRECT child */}
            <img
              className="arco-layer arco-interior"
              data-p="interior"
              src={ASSETS.interior}
              alt="A stone room with a tall arched window onto the sea at golden hour"
              draggable={false}
            />

            {/* z4 dust — DIRECT child; mix-blend-mode:screen */}
            <img
              className="arco-layer arco-dust"
              data-p="dust"
              src={ASSETS.dust}
              alt=""
              aria-hidden="true"
              draggable={false}
            />

            {/* z5 curtain — DIRECT child; mix-blend-mode:screen */}
            <img
              className="arco-curtain"
              data-p="curtain"
              src={ASSETS.curtain}
              alt=""
              aria-hidden="true"
              draggable={false}
            />

            {/* z6 bloom — DIRECT child */}
            <div className="arco-bloom" data-p="bloom" aria-hidden="true" />

            {/* z7 veil — intro only */}
            <div className="arco-veil" data-p="veil" aria-hidden="true" />
          </div>

          {/* z8 side scrims */}
          <div className="arco-scrim arco-scrim-l" aria-hidden="true" />
          <div className="arco-scrim arco-scrim-r" aria-hidden="true" />
          <div className="arco-scrim arco-scrim-b" aria-hidden="true" />

          {/* z9 nav */}
          <nav className="arco-nav" aria-label="Primary">
            <a className="arco-logo" href="#top">
              {BRAND_NAME}
            </a>
            <ul className="arco-links" data-arco-links>
              {NAV_LINKS.map((label) => (
                <li key={label}>
                  <a href={`#${label.toLowerCase()}`}>{label}</a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="arco-burger"
              data-arco-burger
              aria-label="Menu"
              aria-expanded="false"
            >
              <span />
              <span />
            </button>
          </nav>

          {/* Headline block — physical left wall */}
          <div className="arco-copy" data-arco-copy>
            <h1>
              {lines.map((line, i) => (
                <span
                  key={line}
                  className="arco-line"
                  style={{ ["--i" as string]: i }}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="arco-sub">{SUBTEXT}</p>
            <div className="arco-cta-row">
              <a className="arco-cta-primary" href="#viewing" data-arco-cta>
                {CTA_PRIMARY}
              </a>
              <a className="arco-cta-link" href="#brochure">
                {CTA_LINK}
              </a>
            </div>
          </div>

          {/* Specs — physical right wall */}
          <div className="arco-specs" data-arco-specs aria-label="Property facts">
            {SPECS.map((s, i) => (
              <div
                key={s.l}
                className="arco-spec"
                style={{ ["--i" as string]: i }}
              >
                <div className="arco-spec-v">{s.v}</div>
                <div className="arco-spec-l">{s.l}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Script
        src="/js/arco-hero-parallax.js?v=8"
        strategy="afterInteractive"
        nonce={nonce}
      />
    </>
  );
}
