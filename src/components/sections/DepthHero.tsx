"use client";

import { useRef, type MouseEvent } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/motion/gsap";

const DEFAULTS = {
  word: "JAPAN",
  /** Locked plate pair — same crop / lens as the PNG cutout (no mountain ghost). */
  bgSrc: "/hero-bg.jpg",
  maskSrc: "/videos/depth-hero/hero-fg-clean.png?v=4",
  brand: "MAKOR",
  ctaLabel: "WATCH TOUR",
  ctaHref: "#after-hero",
  scrollLabel: "LEARN MORE",
  links: [
    { href: "#destinations", label: "Destinations" },
    { href: "#experiences", label: "Experiences" },
    { href: "#journal", label: "Journal" },
    { href: "#contact", label: "Contact" },
  ],
} as const;

const PLATE =
  "pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[50%_40%] [filter:brightness(0.72)_saturate(0.9)]" as const;

export type DepthHeroProps = {
  word?: string;
  bgSrc?: string;
  maskSrc?: string;
  brand?: string;
  ctaLabel?: string;
  ctaHref?: string;
  scrollLabel?: string;
  links?: ReadonlyArray<{ href: string; label: string }>;
  className?: string;
};

/**
 * Full-viewport “text behind object” depth hero.
 * Layer stack: bg plate → giant word → transparent PNG cutout → UI.
 * Preview: /demo/depth-hero
 */
export function DepthHero({
  word = DEFAULTS.word,
  bgSrc = DEFAULTS.bgSrc,
  maskSrc = DEFAULTS.maskSrc,
  brand = DEFAULTS.brand,
  ctaLabel = DEFAULTS.ctaLabel,
  ctaHref = DEFAULTS.ctaHref,
  scrollLabel = DEFAULTS.scrollLabel,
  links = DEFAULTS.links,
  className = "",
}: DepthHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const scrollRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const stage = stageRef.current;
      const wordEl = wordRef.current;
      const nav = navRef.current;
      const cta = ctaRef.current;
      const scroll = scrollRef.current;
      const line = lineRef.current;
      if (!stage || !wordEl || !nav || !cta || !scroll || !line) return;

      gsap.set(wordEl, { opacity: 0, y: 50, xPercent: -50 });
      gsap.set([nav, cta, scroll], { opacity: 0, y: 16 });
      /* Avoid scaling the filtered plates — Chrome can paint a ghost ridge. */
      gsap.set(stage, { scale: 1, force3D: false });

      if (reduce) {
        gsap.set(wordEl, { opacity: 1, y: 0, xPercent: -50 });
        gsap.set([nav, cta, scroll], { opacity: 1, y: 0 });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(
          wordEl,
          {
            opacity: 1,
            y: 0,
            xPercent: -50,
            duration: 1.35,
            ease: "power2.out",
          },
          0.25,
        )
        .to(
          [nav, cta, scroll],
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: "power2.out",
          },
          0.85,
        );

      gsap.fromTo(
        line,
        { scaleY: 1, transformOrigin: "top center" },
        {
          scaleY: 0.35,
          duration: 1.15,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1,
        },
      );
    },
    { scope: rootRef },
  );

  const onScrollHint = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document
      .getElementById("after-hero")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const uiFont = {
    fontFamily:
      'var(--font-depth-inter), Inter, "Helvetica Neue", Arial, sans-serif',
  } as const;

  return (
    <section
      ref={rootRef}
      className={`relative isolate h-screen min-h-[640px] w-full overflow-hidden bg-[#1a2235] text-white ${className}`}
      lang="en"
      dir="ltr"
      aria-label={`${brand} depth hero`}
    >
      <h1 className="sr-only">
        {brand} — {word}
      </h1>

      <div
        ref={stageRef}
        className="absolute inset-0 z-0"
      >
        {/* z-0 — background plate (matched to cutout) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`${PLATE} z-0`}
        />

        {/* z-10 — destination word, no shadow (avoids ghost glyphs) */}
        <div
          ref={wordRef}
          className="pointer-events-none absolute left-1/2 top-[17%] z-10 select-none whitespace-nowrap font-extrabold uppercase leading-[0.8] tracking-[-0.01em] text-white"
          style={{
            ...uiFont,
            fontSize: "clamp(110px, 24vw, 560px)",
          }}
          aria-hidden="true"
        >
          {word}
        </div>

        {/* z-20 — transparent PNG cutout (sky punched out) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={maskSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`${PLATE} z-20`}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[25] h-44 bg-gradient-to-b from-black/50 via-black/15 to-transparent"
        aria-hidden="true"
      />

      {/* z-30 — interface */}
      <div className="absolute inset-0 z-30" style={uiFont}>
        <nav
          ref={navRef}
          className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 md:px-10 md:py-8"
          aria-label="Primary"
        >
          <a
            href="/"
            className="text-[0.7rem] font-semibold tracking-[0.35em] text-white/95 transition-opacity hover:opacity-80 md:text-xs"
          >
            {brand}
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href + link.label}>
                <a
                  href={link.href}
                  className="text-[0.68rem] font-medium tracking-[0.22em] text-white/70 uppercase transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          ref={ctaRef}
          href={ctaHref}
          className="group absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3.5 overflow-hidden rounded-full px-10 py-[1.05rem] text-[0.65rem] font-semibold tracking-[0.36em] text-white uppercase md:px-12 md:text-[0.7rem]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 100%)",
            border: "1px solid rgba(255,255,255,0.28)",
            boxShadow:
              "0 10px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -1px 0 rgba(0,0,0,0.15)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
          }}
        >
          <span
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.22), transparent 55%)",
            }}
            aria-hidden="true"
          />
          <span className="relative">{ctaLabel}</span>
          <span
            className="relative flex h-[22px] w-[22px] items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.35)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)",
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-2.5 w-2.5 translate-x-px fill-current"
            >
              <path d="M8 5.14v13.72L19 12 8 5.14z" />
            </svg>
          </span>
        </a>

        <a
          ref={scrollRef}
          href="#after-hero"
          onClick={onScrollHint}
          className="group absolute bottom-8 left-6 flex items-center gap-5 md:bottom-10 md:left-10"
          aria-label={scrollLabel}
        >
          <span
            className="text-[0.58rem] font-medium tracking-[0.38em] text-white/80 uppercase transition-colors duration-300 group-hover:text-white"
          >
            {scrollLabel}
          </span>
          <span
            className="relative block h-16 w-px overflow-hidden"
            style={{ background: "rgba(255,255,255,0.18)" }}
            aria-hidden="true"
          >
            <span
              ref={lineRef}
              className="absolute inset-x-0 top-0 block h-full w-full"
              style={{
                background:
                  "linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.35) 100%)",
              }}
            />
          </span>
        </a>
      </div>
    </section>
  );
}
