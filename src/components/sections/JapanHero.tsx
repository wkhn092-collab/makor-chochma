"use client";

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type MouseEvent,
} from "react";
import { SITE } from "@/content/site";
import { getCopy } from "@/content/copy";
import "./japan-hero.css";

/** Destination / depth word — keep 4–6 Latin letters for this composition. */
const HERO_WORD = "JAPAN";

const ASSETS = {
  bg: "/hero-bg.jpg",
  fg: "/hero-fg.png",
} as const;

/** No project social network URLs — fall back to placeholder destinations. */
const SOCIALS = [
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.2 3.5-6.2 3.5z" />
      </svg>
    ),
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 8.5h2.5V5.2A32 32 0 0 0 13.1 5C10.3 5 8.4 6.7 8.4 9.9V12H6v3.5h2.4V22h3.6v-6.5H15l.5-3.5h-3.1V10c0-1 .3-1.5 1.6-1.5z" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.59l-5.16-6.74L5.2 22H1.94l8.03-9.17L1.5 2h6.76l4.66 6.15L18.244 2zm-1.16 18.1h1.81L7.04 3.8H5.1l12 16.3z" />
      </svg>
    ),
  },
] as const;

type Props = {
  /** Preview locale — defaults to site primary (he). */
  locale?: "he" | "en";
};

/**
 * Full-viewport Japan depth hero: word sits between bg + sky-cut fg.
 * Preview: /demo/japan-hero
 */
export function JapanHero({ locale = "he" }: Props) {
  const copy = getCopy(locale);
  const dir = copy.dir;
  const panelId = useId();
  const [menuOpen, setMenuOpen] = useState(false);

  const brand =
    locale === "he" ? SITE.brandShort : "Makor Chochma";
  const pageTitle = copy.meta.title;

  const p = locale === "he" ? "" : "/en";
  const links = [
    { href: `${p}/about`, label: copy.nav.about, active: true },
    { href: `${p}/services`, label: copy.nav.services, active: false },
    { href: `${p}/recommendations`, label: copy.nav.testimonials, active: false },
    { href: `${p}/contact`, label: copy.nav.contact, active: false },
  ];

  const ctaLabel = copy.hero.ctaPrimary;
  const ctaHref = `${p}/contact`;
  const learnMore = locale === "he" ? "למידע נוסף" : "Learn more";

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  const scrollNext = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const next = document.getElementById("after-hero");
    next?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className={`japan-hero${menuOpen ? " is-menu-open" : ""}`}
      lang={locale}
      dir={dir}
      aria-label={brand}
    >
      <h1 className="sr-only">{pageTitle}</h1>

      <div className="hero-stage">
        <img
          className="hero-bg"
          src={ASSETS.bg}
          alt="Snowy Japanese town at blue hour with Mount Fuji behind a lit convenience store"
          draggable={false}
        />

        <div className="hero-word" aria-hidden="true">
          {HERO_WORD}
        </div>

        <img
          className="hero-fg"
          src={ASSETS.fg}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      </div>

      <div className="hero-top-grad" aria-hidden="true" />

      <div className="hero-ui">
        <nav className="hero-nav" aria-label={locale === "he" ? "ניווט ראשי" : "Primary"}>
          <a className="hero-logo" href={p || "/"}>
            <span>{brand}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s-7-5.3-7-11a7 7 0 1 1 14 0c0 5.7-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.25" />
            </svg>
          </a>

          <div className="hero-nav-right">
            <ul className="hero-links">
              {links.map((l) => (
                <li key={l.href + l.label}>
                  <a
                    href={l.href}
                    className={l.active ? "is-active" : undefined}
                    aria-current={l.active ? "page" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              className="hero-login"
              href={ctaHref}
              aria-label={locale === "he" ? "התחברות / יצירת קשר" : "Log in / contact"}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M10 12h7" />
                <path d="M14.5 9.5 17 12l-2.5 2.5" />
                <path d="M8 8.5v7" />
              </svg>
            </a>

            <button
              type="button"
              className="hero-burger"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls={panelId}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>

        <ul className="hero-mobile-panel" id={panelId}>
          {links.map((l) => (
            <li key={`m-${l.href}-${l.label}`}>
              <a href={l.href} onClick={closeMenu}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="hero-cta" href={ctaHref}>
          {ctaLabel}
        </a>

        <a
          className="hero-side"
          href="#after-hero"
          onClick={scrollNext}
          aria-label={learnMore}
        >
          <span className="hero-side-label">{learnMore}</span>
          <span className="hero-side-track" aria-hidden="true">
            <span className="hero-side-glow" />
          </span>
        </a>

        <ul className="hero-socials" aria-label={locale === "he" ? "רשתות חברתיות" : "Social"}>
          {SOCIALS.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
