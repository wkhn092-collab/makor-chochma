"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/motion/gsap";
import "./luxe-atelier.css";

const IMG = {
  shop: "/images/luxe/shop-interior.jpg",
  chair: "/images/luxe/chair-close.jpg",
  shave: "/images/luxe/shave.jpg",
  tools: "/images/luxe/tools.jpg",
  beard: "/images/luxe/beard.jpg",
  detail: "/images/luxe/detail.jpg",
  team: "/images/luxe/team.jpg",
  ambiance: "/images/luxe/ambiance.jpg",
} as const;

const SERVICES = [
  {
    name: "תספורת חתימה",
    time: "45 דק׳",
    price: "₪180",
    blurb: "ייעוץ, מספריים יפניות, וגימור בשמנים חמים.",
    img: IMG.chair,
  },
  {
    name: "גילוח במגבת חמה",
    time: "40 דק׳",
    price: "₪140",
    blurb: "סכין ישרה, מגבות קיטור, ושמנים מרגיעים.",
    img: IMG.shave,
  },
  {
    name: "פיסול זקן",
    time: "30 דק׳",
    price: "₪110",
    blurb: "קו, צורה וקצה רך — פרופיל נקי ומדויק.",
    img: IMG.beard,
  },
] as const;

const GALLERY = [
  { src: IMG.shop, label: "האטלייה" },
  { src: IMG.tools, label: "הכלים" },
  { src: IMG.detail, label: "הפרטים" },
  { src: IMG.ambiance, label: "האווירה" },
  { src: IMG.team, label: "הצוות" },
  { src: IMG.chair, label: "הכיסא" },
] as const;

const SPECS = [
  { v: "7", l: "ספרים מומחים" },
  { v: "45", l: "דק׳ לתספורת" },
  { v: "2026", l: "שנת ייסוד" },
] as const;

const WA =
  "https://wa.me/972500000000?text=" +
  encodeURIComponent("שלום, אשמח לקבוע תור בלוקס");

/**
 * Hebrew RTL sales body — photo-forward, trust + WhatsApp.
 * Stock plates marked הדמיה until real shoot.
 */
export function LuxeAtelier() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return;

      const blocks = root.querySelectorAll<HTMLElement>("[data-reveal]");
      blocks.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: (i % 3) * 0.06,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      const pans = root.querySelectorAll<HTMLElement>("[data-pan]");
      pans.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="luxe-atelier"
      dir="rtl"
      lang="he"
      aria-label="לוקס מספרה — שירותים וגלריה"
    >
      <p className="luxe-sim-note" data-reveal>
        תמונות האווירה מסומנות כהדמיה עד לצילום אמיתי באטלייה.
      </p>

      {/* Statement + shop plate */}
      <div className="luxe-statement">
        <div className="luxe-statement__copy" data-reveal>
          <p className="luxe-eyebrow">האטלייה</p>
          <h2>
            לא עוד תספורת.
            <br />
            <span>טקס מדויק של <bdi dir="ltr">45</bdi> דקות.</span>
          </h2>
          <p className="luxe-lead">
            כיסא אחד. ספר אחד. אפס הפרעות. בלוקס כל תור נמדד בתוצאה —
            לא בשעון המתנה.
          </p>
          <ul className="luxe-specs" aria-label="מספרים">
            {SPECS.map((s) => (
              <li key={s.l}>
                <strong>
                  <bdi dir="ltr">{s.v}</bdi>
                </strong>
                <span>{s.l}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="luxe-statement__media" data-reveal>
          <div className="luxe-frame">
            <img data-pan src={IMG.shop} alt="" aria-hidden="true" />
          </div>
          <figcaption>
            הדמיה · פנים האטלייה
          </figcaption>
        </figure>
      </div>

      {/* Services */}
      <div className="luxe-services" id="services">
        <header className="luxe-sec-head" data-reveal>
          <p className="luxe-eyebrow">השירותים</p>
          <h2>שלושה טקסים. אפס פשרות.</h2>
        </header>
        <div className="luxe-services__grid">
          {SERVICES.map((svc) => (
            <article key={svc.name} className="luxe-svc" data-reveal>
              <div className="luxe-svc__media">
                <img data-pan src={svc.img} alt="" aria-hidden="true" />
                <span className="luxe-tag">הדמיה</span>
              </div>
              <div className="luxe-svc__body">
                <div className="luxe-svc__row">
                  <h3>{svc.name}</h3>
                  <p className="luxe-price">
                    <bdi dir="ltr">{svc.price}</bdi>
                  </p>
                </div>
                <p className="luxe-svc__meta">
                  <bdi dir="ltr">{svc.time}</bdi>
                </p>
                <p className="luxe-svc__blurb">{svc.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Wide band */}
      <div className="luxe-band" data-reveal>
        <div className="luxe-band__media">
          <img data-pan src={IMG.detail} alt="" aria-hidden="true" />
        </div>
        <div className="luxe-band__copy">
          <p className="luxe-eyebrow">הכלים</p>
          <h2>
            פלדה יפנית.
            <br />
            ידיים ישראליות.
          </h2>
          <p>
            כל מספריים מכוילות מחדש כל בוקר. כל סכין עוברת חיטוי כפול.
            אתם מרגישים את זה מהמגע הראשון.
          </p>
        </div>
      </div>

      {/* Gallery mosaic */}
      <div className="luxe-gallery" id="gallery">
        <header className="luxe-sec-head" data-reveal>
          <p className="luxe-eyebrow">גלריה</p>
          <h2>האור, העץ, המתכת.</h2>
        </header>
        <div className="luxe-mosaic">
          {GALLERY.map((g, i) => (
            <figure
              key={g.src}
              className={`luxe-tile luxe-tile--${i + 1}`}
              data-reveal
            >
              <img src={g.src} alt="" aria-hidden="true" loading="lazy" />
              <figcaption>
                {g.label}
                <span> · הדמיה</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Trust + CTA */}
      <div className="luxe-close" id="book-he">
        <div className="luxe-close__copy" data-reveal>
          <p className="luxe-eyebrow">התור הבא</p>
          <h2>
            מקום אחד פנוי
            <br />
            השבוע.
          </h2>
          <p className="luxe-lead">
            בלי ספירה לאחור מזויפת — רק יומן אמיתי. כתבו בוואטסאפ ונאשר
            מול הספר שלכם תוך דקות.
          </p>
          <div className="luxe-cta-row">
            <a className="luxe-btn luxe-btn--gold" href={WA} target="_blank" rel="noopener noreferrer">
              קביעת תור בוואטסאפ
            </a>
            <a className="luxe-btn luxe-btn--ghost" href="#services">
              חזרה לשירותים
            </a>
          </div>
          <ul className="luxe-trust">
            <li>ביטול עד <bdi dir="ltr">12</bdi> שעות לפני</li>
            <li>תשלום במקום · מזומן / אשראי</li>
            <li>ללא הרשמה מראש</li>
          </ul>
        </div>
        <figure className="luxe-close__media" data-reveal>
          <img src={IMG.team} alt="" aria-hidden="true" />
          <figcaption>הדמיה · הצוות</figcaption>
        </figure>
      </div>

      {/* Sticky mobile CTA */}
      <div className="luxe-sticky" aria-label="פעולה מהירה">
        <a href={WA} target="_blank" rel="noopener noreferrer">
          וואטסאפ · קביעת תור
        </a>
      </div>
    </section>
  );
}

export default LuxeAtelier;
