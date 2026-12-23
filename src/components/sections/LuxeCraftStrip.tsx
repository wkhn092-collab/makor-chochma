"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/motion/gsap";

const CARDS = [
  {
    title: "תספורת\nחתימה",
    body: "ייעוץ, מספריים יפניות וגימור בשמנים — 45 דקות של דיוק.",
    img: "/images/luxe/chair-close.jpg",
  },
  {
    title: "גילוח\nחם",
    body: "מגבות קיטור, סכין ישרה ושמנים מרגיעים עד העור.",
    img: "/images/luxe/shave.jpg",
  },
  {
    title: "פיסול\nזקן",
    body: "קו, צורה וקצה רך — פרופיל נקי שמחזיק ימים.",
    img: "/images/luxe/beard.jpg",
  },
  {
    title: "טיפוח\nכלים",
    body: "כיול בוקר לכל מספריים וחיטוי כפול לכל סכין.",
    img: "/images/luxe/tools.jpg",
  },
  {
    title: "האטלייה",
    body: "עץ, מתכת ואור חם — חלל שנבנה בשביל הריכוז שלכם.",
    img: "/images/luxe/detail.jpg",
  },
] as const;

/**
 * KV-style pinned horizontal strip — barbershop services only.
 */
export function LuxeCraftStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const letters = lettersRef.current;
      if (!section || !track || prefersReducedMotion()) return;

      gsap.registerPlugin(ScrollTrigger);

      const getDistance = () =>
        Math.max(0, track.scrollWidth - section.clientWidth);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(getDistance() * 1.15, window.innerHeight * 2.2)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      if (letters) {
        gsap.fromTo(
          letters,
          { xPercent: 20 },
          {
            xPercent: -40,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(getDistance() * 1.15, window.innerHeight * 2.2)}`,
              scrub: 1,
            },
          },
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="luxe-strip relative h-[100svh] overflow-hidden bg-[#0A0A0A] text-[#F5F5F7]"
      dir="rtl"
      lang="he"
      aria-label="השירותים — גלילה אופקית"
    >
      <p
        ref={lettersRef}
        aria-hidden
        className="pointer-events-none absolute top-[18%] right-0 z-0 whitespace-nowrap font-[family-name:var(--font-frank),'Frank_Ruhl_Libre',Georgia,serif] text-[clamp(4rem,18vw,14rem)] leading-[0.8] text-[#1a1a1a] mix-blend-screen"
        style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
      >
        OUR SERVICES · השירותים ·
      </p>

      <div className="absolute top-6 right-6 left-6 z-20 flex items-center justify-between">
        <p
          className="text-[0.7rem] tracking-[0.3em] text-[#D4AF37] uppercase"
          style={{ fontFamily: "Heebo, Manrope, system-ui, sans-serif" }}
        >
          THE CRAFT
        </p>
        <a
          href="#luxe-book"
          className="rounded-full border border-[rgba(212,175,55,0.45)] px-4 py-2 text-xs font-semibold tracking-wide text-[#D4AF37]"
          style={{ fontFamily: "Heebo, system-ui, sans-serif" }}
        >
          קביעת תור
        </a>
      </div>

      <div
        ref={trackRef}
        className="relative z-10 flex h-full items-center gap-8 pr-6 pl-[12vw] will-change-transform md:gap-12 md:pr-10"
      >
        <div className="w-[min(72vw,420px)] shrink-0">
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] leading-[0.98] text-[#F5F5F7]"
            style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
          >
            כל מה שהשיער
            <br />
            והזקן צריכים.
            <br />
            <span className="text-[#D4AF37]">תחת קורת גג אחת.</span>
          </h2>
          <p
            className="mt-6 max-w-[34ch] text-[13px] leading-relaxed text-[rgba(245,245,247,0.62)]"
            style={{ fontFamily: "Heebo, system-ui, sans-serif" }}
          >
            מאוויר עד טיפוח אחרון — רשת אחת של דיוק, בלי תורים כפולים ובלי
            הפתעות במחיר.
          </p>
        </div>

        {CARDS.map((card) => (
          <article
            key={card.title}
            className="relative h-[58vh] w-[min(78vw,320px)] shrink-0 overflow-hidden border border-[rgba(212,175,55,0.2)] md:h-[62vh] md:w-[340px]"
          >
            <img
              src={card.img}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover opacity-55"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
              <h3
                className="whitespace-pre-line text-[clamp(1.6rem,3vw,2.1rem)] leading-[1.05] text-[#F5F5F7]"
                style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
              >
                {card.title}
              </h3>
              <p
                className="mt-3 text-[13px] leading-relaxed text-[rgba(245,245,247,0.7)]"
                style={{ fontFamily: "Heebo, system-ui, sans-serif" }}
              >
                {card.body}
              </p>
              <span className="mt-4 inline-block text-[10px] tracking-wide text-[rgba(245,245,247,0.45)]">
                הדמיה
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LuxeCraftStrip;
