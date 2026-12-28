import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { preload } from "react-dom";
import type { Copy } from "@/content/copy";
import { SITE_IMAGES } from "@/content/images";
import { SITE } from "@/content/site";
import { Marquee } from "@/motion/Marquee";
import { HeroFan } from "@/components/sections/HeroFan";
import "./hero-fan.css";

type Props = { copy: Copy };

/** Must match Tailwind `md` (48rem). */
const HERO_DESKTOP_MEDIA = "(min-width: 768px)";
const HERO_MOBILE_MEDIA = "(max-width: 767.98px)";

function FactsStrip({ facts }: { facts: string[] }) {
  return (
    <div className="border-t border-gold/25 bg-parchment py-3.5 sm:py-4 md:py-5">
      <span className="sr-only">{facts.join(" · ")}</span>
      <div aria-hidden="true">
        <Marquee duration={40} gap="2.75rem" pauseOnHover>
          {facts.map((fact) => (
            <span
              key={fact}
              className="font-display text-lead font-medium tracking-[-0.01em] whitespace-nowrap text-ink sm:text-[clamp(1.05rem,0.9rem+1.1vw,1.6rem)]"
            >
              <bdi>{fact}</bdi>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

/**
 * Full-bleed LCP photo + centered copy + responsive fan (3 mobile / 9 desktop).
 */
export function Hero({ copy }: Props) {
  const heroImage = { alt: "", fill: true, sizes: "100vw", quality: 100 } as const;
  const { props: heroMobile } = getImageProps({
    ...heroImage,
    src: SITE_IMAGES.hero.src,
    loading: "eager",
    fetchPriority: "high",
  });
  const { props: heroDesktop } = getImageProps({
    ...heroImage,
    src: SITE_IMAGES.heroDesktop.src,
  });
  preload(heroMobile.src, {
    as: "image",
    imageSrcSet: heroMobile.srcSet,
    imageSizes: "100vw",
    media: HERO_MOBILE_MEDIA,
    fetchPriority: "high",
  });
  preload(heroDesktop.src, {
    as: "image",
    imageSrcSet: heroDesktop.srcSet,
    imageSizes: "100vw",
    media: HERO_DESKTOP_MEDIA,
    fetchPriority: "high",
  });

  const heroAlt =
    copy.locale === "he" ? SITE_IMAGES.hero.altHe : SITE_IMAGES.hero.altEn;
  const isHe = copy.locale === "he";

  const facts =
    copy.locale === "he"
      ? [
          "ספרי תורה ספרדים",
          "ספרי תורה תימנים",
          "בכל הגדלים, מ־36 ס״מ ועד 60 ס״מ",
          "תפילין מהודרות",
          "מזוזות",
          "מגילות אסתר",
          "פיטום הקטורת",
          "מכון סת״ם באלעד",
          `ב״ה ${SITE.yearsExperience} שנות ניסיון`,
          "משמרת סת״ם",
          "יד רפאל",
        ]
      : [
          "Sephardic Sifrei Torah",
          "Yemenite Sifrei Torah",
          "In every size, from 36 cm to 60 cm",
          "Mehudar tefillin",
          "Mezuzot",
          "Esther megillot",
          "Pitum HaKetoret",
          "Stam institute in Elad",
          `${SITE.yearsExperience} years of experience`,
          "Mishmeret Stam",
          "Yad Rafael",
        ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mc-hero-stage relative isolate flex min-h-[calc(100svh-var(--mc-header-h)+4.5rem)] flex-col overflow-hidden text-ink"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{ backgroundColor: "#1a1816" }}
      >
        {/* One <picture>: mobile locked crop / desktop landscape — each device fetches only its own file */}
        <picture>
          <source
            media={HERO_DESKTOP_MEDIA}
            srcSet={heroDesktop.srcSet}
            sizes="100vw"
          />
          <img
            {...heroMobile}
            alt=""
            className="object-cover contrast-[1.08] saturate-[1.08] [object-position:50%_30%] md:contrast-[1.06] md:saturate-[1.05] md:[object-position:50%_38%]"
          />
        </picture>
        {/* Soft top veil for headline + bottom wash under the fan */}
        <div
          className="absolute inset-x-0 top-0 h-[34%] md:h-[28%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(247,244,239,0.62) 0%, rgba(247,244,239,0.22) 55%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[36%] md:h-[24%]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(247,244,239,0.45) 45%, rgba(247,244,239,0.88) 100%)",
          }}
        />
      </div>

      <span className="sr-only">{heroAlt}</span>

      <div className="flex-1 md:hidden" aria-hidden="true" />

      {/* Copy sits at the kippah — not floating above the head */}
      <div
        className="relative z-30 mx-auto flex w-full max-w-[1180px] shrink-0 flex-col px-4 sm:px-6"
        style={{ paddingTop: "calc(var(--mc-header-h) + 4.25rem)" }}
      >
        <div className="relative isolate flex flex-col items-center text-center [text-shadow:0_1px_18px_rgb(247_244_239/0.95),0_0_2px_rgb(247_244_239/1)]">
          {/* Parchment glow — keeps small lines legible over the scroll's lettering */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 sm:-inset-x-24 sm:-inset-y-10 md:hidden"
            style={{
              background:
                "radial-gradient(closest-side, rgba(247,244,239,0.85) 0%, rgba(247,244,239,0.55) 55%, transparent 100%)",
            }}
          />
          <p
            className="mc-hero-in mb-2.5 font-display text-[1.35rem] font-bold text-[var(--gold-deep)] [text-shadow:0_1px_2px_rgb(247_244_239/1),0_0_12px_rgb(247_244_239/1)] sm:text-[1.45rem] md:mb-0 md:text-[1.75rem] md:[text-shadow:0_1px_2px_rgb(247_244_239/1),0_0_14px_rgb(247_244_239/1),0_0_28px_rgb(247_244_239/0.9)]"
            style={{ "--d": "60ms" } as CSSProperties}
          >
            {copy.hero.verse}
            <span className="ms-2 inline-block rounded-full bg-parchment/85 px-2 py-0.5 align-middle text-[0.9rem] font-bold text-ink [text-shadow:none] sm:text-[0.95rem] md:text-[1.05rem]">
              ({copy.hero.verseSource})
            </span>
          </p>

          <h1
            id="hero-title"
            className="mc-hero-display mc-hero-in mt-2 max-w-[16ch] text-ink sm:max-w-[20ch]"
            style={{ "--d": "140ms" } as CSSProperties}
          >
            <span className="block">{copy.hero.h1}</span>
            <span className="block">{copy.hero.h1Line2}</span>
          </h1>

          <p
            className="mc-hero-in mt-2.5 max-w-[36ch] text-[0.85rem] font-semibold leading-snug text-ink sm:mt-3 sm:max-w-[42ch] sm:text-[0.95rem]"
            style={{ "--d": "280ms" } as CSSProperties}
          >
            {copy.hero.h2}
          </p>

          <div
            className="mc-hero-in pointer-events-auto mt-3 flex w-full flex-col items-center gap-1.5 sm:mt-3.5 [text-shadow:none]"
            style={{ "--d": "420ms" } as CSSProperties}
          >
            <a
              href="#lead"
              id="hero-cta"
              data-analytics="hero_cta"
              className="btn-primary min-h-11 touch-manipulation px-7 text-center text-[0.95rem]"
            >
              {copy.hero.ctaPrimary}
            </a>
          </div>
        </div>
      </div>

      <div className="min-h-8 flex-1 sm:min-h-12" aria-hidden="true" />

      <div className="relative z-20 mt-auto w-full shrink-0">
        <div
          className="mc-hero-fan-slot mc-hero-in"
          style={{ "--d": "900ms" } as CSSProperties}
        >
          <HeroFan locale={copy.locale} />
          <p className="sr-only">
            {isHe
              ? "רגעים ממלאכת הקודש: ייעוץ, כתיבה, הגהה, ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת"
              : "Moments from the sacred work: consult, writing, proofing, Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret"}
          </p>
        </div>
        <div className="mc-hero-peek-marquee relative z-10">
          <FactsStrip facts={facts} />
        </div>
      </div>
    </section>
  );
}
