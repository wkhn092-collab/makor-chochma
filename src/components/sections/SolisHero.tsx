import Script from "next/script";
import { headers } from "next/headers";
import "./solis-hero.css";

/* ——— CONTENT VARIABLES (samples only — edit these) ——— */
const BRAND_NAME = "SOLIS";
const NAV_LINKS = ["Residences", "Architecture", "Location", "Journal"] as const;
const HEADLINE = "Built where the land runs out.";
const SUBTEXT =
  "Four houses on one cliff. Nobody above you, nothing between you and the water.";
const CTA_PRIMARY = "Request a private viewing";
const CTA_LINK = "See the floor plans";
const SPECS = [
  { v: "4", l: "houses" },
  { v: "1,240 m²", l: "built area" },
  { v: "2.1 ha", l: "private land" },
  { v: "270°", l: "open sea view" },
] as const;

/** Cache-bust after hero_assets.py rebuild (scene-a). */
const ASSET_V = "14";
const ASSETS = {
  plate: `/images/hero/plate.jpg?v=${ASSET_V}`,
  villa: `/images/hero/villa.png?v=${ASSET_V}`,
  windows: `/images/hero/windows.jpg?v=${ASSET_V}`,
  branch: `/images/hero/branch.png?v=${ASSET_V}`,
  key: `/images/hero/key.png?v=${ASSET_V}`,
} as const;

/** Split headline into ~2 visual lines for staggered fade-up. */
function headlineLines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 4) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

/**
 * Full-screen layered Solis hero.
 * Static markup + CSS; one vanilla JS file for the parallax loop.
 * Preview: /demo/solis-hero
 */
export async function SolisHero() {
  const h = await headers();
  const nonce = h.get("x-nonce") ?? undefined;
  const letters = Array.from(BRAND_NAME);
  const lines = headlineLines(HEADLINE);

  return (
    <>
      <section
        className="solis-hero"
        data-solis-hero
        lang="en"
        dir="ltr"
        aria-label={`${BRAND_NAME} residences`}
      >
        {/* STAGE — locked 16:9 cover */}
        <div className="solis-stage">
          {/* z1 */}
          <img
            className="solis-layer solis-plate"
            data-p="plate"
            src={ASSETS.plate}
            alt=""
            aria-hidden="true"
            draggable={false}
          />

          {/* z2 giant brand word */}
          <div className="solis-word" data-p="word" aria-hidden="true">
            {letters.map((ch, i) => (
              <span key={`${ch}-${i}`} style={{ ["--i" as string]: i }}>
                {ch}
              </span>
            ))}
          </div>

          {/* z3 spill */}
          <div className="solis-spill" aria-hidden="true" />

          {/* z4 villa — DIRECT child of stage (do not wrap) */}
          <img
            className="solis-layer solis-villa"
            data-p="villa"
            src={ASSETS.villa}
            alt="A concrete villa glowing above the sea at dusk"
            draggable={false}
          />

          {/* z5 night veil */}
          <div className="solis-night" aria-hidden="true" />

          {/* z6 windows — DIRECT child; mix-blend-mode:screen */}
          <img
            className="solis-layer solis-windows"
            data-p="windows"
            src={ASSETS.windows}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        </div>

        {/* z7 branch — outer parallax / inner sway */}
        <div className="solis-branch-wrap" data-p="branch" aria-hidden="true">
          <img
            className="solis-branch"
            src={ASSETS.branch}
            alt=""
            draggable={false}
          />
        </div>

        {/* z8 thread + key */}
        <div className="solis-depth" data-p="key" aria-hidden="true">
          <div className="solis-pendulum">
            <div className="solis-thread" />
            <img
              className="solis-key"
              src={ASSETS.key}
              alt=""
              draggable={false}
            />
          </div>
        </div>

        {/* z9 scrim — under headline, above stage */}
        <div className="solis-scrim" aria-hidden="true" />

        {/* z10 nav — above stage, word, branch */}
        <nav className="solis-nav" aria-label="Primary">
          <a className="solis-logo" href="#top">
            {BRAND_NAME}
          </a>
          <ul className="solis-links" data-solis-links>
            {NAV_LINKS.map((label) => (
              <li key={label}>
                <a href={`#${label.toLowerCase()}`}>{label}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="solis-burger"
            data-solis-burger
            aria-label="Menu"
            aria-expanded="false"
          >
            <span />
            <span />
          </button>
        </nav>

        {/* z10 headline block — physical left */}
        <div className="solis-copy">
          <h1>
            {lines.map((line, i) => (
              <span
                key={line}
                className="solis-line"
                style={{ ["--i" as string]: i }}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="solis-sub">{SUBTEXT}</p>
          <div className="solis-cta-row">
            <a className="solis-cta-primary" href="#viewing" data-solis-cta>
              {CTA_PRIMARY}
            </a>
            <a className="solis-cta-link" href="#plans">
              {CTA_LINK}
            </a>
          </div>
        </div>

        {/* z10 specs — physical right */}
        <div className="solis-specs" aria-label="Property facts">
          {SPECS.map((s, i) => (
            <div
              key={s.l}
              className="solis-spec"
              style={{ ["--i" as string]: i }}
            >
              <div className="solis-spec-v">{s.v}</div>
              <div className="solis-spec-l">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <Script
        src="/js/solis-hero-parallax.js?v=14"
        strategy="afterInteractive"
        nonce={nonce}
      />
    </>
  );
}
