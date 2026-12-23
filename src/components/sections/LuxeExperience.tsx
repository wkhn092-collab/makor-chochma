"use client";

import { useEffect, useRef } from "react";
import { LuxeFooter, LuxeHeader } from "./LuxeChrome";
import "./luxe-experience.css";

const WA =
  "https://wa.me/972500000000?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%95%D7%A2%20%D7%AA%D7%95%D7%A8%20%D7%91%D7%9C%D7%95%D7%A7%D7%A1";

const IMG = {
  shop: "/images/luxe/shop-interior.jpg",
  chair: "/images/luxe/chair-close.jpg",
  shave: "/images/luxe/shave.jpg",
  tools: "/images/luxe/tools.jpg",
  beard: "/images/luxe/beard.jpg",
  detail: "/images/luxe/detail.jpg",
  team: "/images/luxe/team.jpg",
} as const;

const MENU = [
  {
    num: "01",
    title: "תספורת קלאסית",
    body: "מכונה + מספריים. קווים נקיים. אפס חיפזון.",
    price: "₪180",
  },
  {
    num: "02",
    title: "מגבת חמה + גילוח",
    body: "קיטור, סכין ישרה, שמן אפטר־שייב.",
    price: "₪220",
  },
  {
    num: "03",
    title: "פיסול זקן",
    body: "צורה, קו לחי, קצה רך לפי מבנה הפנים.",
    price: "₪120",
  },
  {
    num: "04",
    title: "החוויה המלאה",
    body: "45 דק׳ · כיסא אחד · שמכם על הדלת.",
    price: "₪320",
  },
] as const;

/**
 * LUXE body: pearl mosaic → menu → craft → finale.
 * 3D scissors live in LuxeScissors (page-level, flies through hero too).
 */
export function LuxeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stages = Array.from(root.querySelectorAll<HTMLElement>("[data-stage]"));
    const reveal = () => {
      stages.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 40) {
          s.classList.add("in");
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );
    stages.forEach((s) => io.observe(s));
    reveal();
    window.addEventListener("scroll", reveal, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", reveal);
    };
  }, []);

  return (
    <div ref={rootRef} className="lx" dir="rtl" lang="he">
      <LuxeHeader />

      <div className="lx-runway">
        <section
          className="lx-mosaic in"
          id="lx-atelier"
          data-stage
          data-scissors-beat
          data-theme="light"
          aria-label="האטלייה"
        >
          <div className="lx-fade lx-fade--down" aria-hidden />
          <div className="lx-mosaic__intro">
            <h2>הכיסא מחכה. אתם נכנסים.</h2>
            <p>לבנים, עור, פלדה — בלי רעש. רק חדר שמכיר אתכם.</p>
          </div>
          <div className="lx-mosaic__grid">
            <figure className="lx-cell lx-cell--hero">
              <img src={IMG.shop} alt="" aria-hidden />
              <figcaption>
                <p>רוצים מראה חדש?</p>
                <p>כיסא אחד. 45 דקות. שמכם על הדלת.</p>
                <a
                  className="lx-btn lx-btn--ink"
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  קביעת תור
                </a>
              </figcaption>
            </figure>
            <figure className="lx-cell">
              <img src={IMG.team} alt="" aria-hidden />
              <span className="lx-cell--badge">STATION</span>
            </figure>
            <div className="lx-cell lx-cell--pocket" id="scissors-pocket">
              <img src={IMG.tools} alt="" aria-hidden />
              <div className="lx-cell--pocket-veil" />
              <span>המספריים נוחתות כאן</span>
            </div>
            <figure className="lx-cell">
              <img src={IMG.chair} alt="" aria-hidden />
              <span className="lx-cell--badge">CHAIR</span>
            </figure>
          </div>
          <p className="lx-sim">הדמיה · צילומי אווירה עד סשן אמיתי</p>
        </section>

        <section
          className="lx-menu"
          id="lx-menu"
          data-stage
          data-theme="dark"
          aria-label="תפריט שירותים"
        >
          <div className="lx-fade lx-fade--up" aria-hidden />
          <div className="lx-menu__head">
            <div>
              <p className="lx-eyebrow">התפריט</p>
              <h2>ארבעה טקסים. בלי תוספות מיותרות.</h2>
            </div>
            <p>מחירים שקופים. ביטול עד 12 שעות. הוואטסאפ הוא היומן.</p>
          </div>
          <div className="lx-menu__grid">
            {MENU.map((item) => (
              <article key={item.num} className="lx-card">
                <p className="lx-card__num">{item.num}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="lx-card__price">{item.price}</span>
              </article>
            ))}
          </div>
          <div className="lx-menu__cta">
            <a
              className="lx-btn lx-btn--primary"
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
            >
              לשריין ביומן
            </a>
          </div>
        </section>

        <section
          className="lx-craft"
          id="lx-craft"
          data-stage
          data-scissors-beat
          data-theme="dark"
        >
          <div
            className="lx-craft__bg"
            style={{ backgroundImage: `url(${IMG.tools})` }}
          />
          <div className="lx-craft__copy">
            <p className="lx-num">01</p>
            <h2>
              התספורת
              <br />
              מתחילה באוויר
            </h2>
            <p className="lx-body">
              פלדה יפנית, כיסא אחד, אפס הפרעות. גללו — המספריים עוקבות אחריכם.
            </p>
            <a className="lx-btn lx-btn--ghost" href="#lx-book">
              להמשך הטקס
            </a>
          </div>
        </section>

        <section className="lx-craft" data-stage data-scissors-beat data-theme="dark">
          <div
            className="lx-craft__bg"
            style={{ backgroundImage: `url(${IMG.shave})` }}
          />
          <div className="lx-craft__copy">
            <p className="lx-num">02</p>
            <h2>
              טקס
              <br />
              מגבת חמה
            </h2>
            <p className="lx-body">
              קיטור מרכך. הסכין מחכה. כשאתם מגיעים — החדר כבר מכיר את העור.
            </p>
            <a
              className="lx-btn lx-btn--primary"
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
            >
              לשריין מגבת
            </a>
          </div>
        </section>

        <section className="lx-craft" data-stage data-scissors-beat data-theme="dark">
          <div
            className="lx-craft__bg"
            style={{ backgroundImage: `url(${IMG.beard})` }}
          />
          <div className="lx-craft__copy">
            <p className="lx-num">03</p>
            <h2>
              פיסול
              <br />
              זקן
            </h2>
            <p className="lx-body">
              קו, צורה, קצה רך. אותו כלי שסבא סמך עליו — מכויל להיום.
            </p>
            <a
              className="lx-btn lx-btn--ghost"
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
            >
              פיסול בוואטסאפ
            </a>
          </div>
        </section>

        <section
          className="lx-finale"
          data-stage
          data-scissors-beat
          data-theme="dark"
          id="lx-book"
          aria-label="קביעת תור"
        >
          <div className="lx-fade lx-fade--up" aria-hidden />
          <div className="lx-finale__frame" id="scissors-exit">
            <img src={IMG.detail} alt="" aria-hidden />
            <div className="lx-finale__veil" />
          </div>
          <div className="lx-finale__copy">
            <p className="lx-eyebrow">התור הבא</p>
            <h2>
              המספריים נכנסות
              <br />
              לכיסא. אתם באים אחריהן.
            </h2>
            <p className="lx-body">
              בלי ספירה מזויפת — רק יומן אמיתי. כתבו בוואטסאפ ונאשר מול הספר.
            </p>
            <div className="lx-finale__actions">
              <a
                className="lx-btn lx-btn--primary"
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
              >
                קביעת תור בוואטסאפ
              </a>
              <a className="lx-btn lx-btn--ghost" href="tel:+972500000000">
                שיחה ישירה
              </a>
            </div>
          </div>
        </section>
      </div>

      <LuxeFooter />
    </div>
  );
}

export default LuxeExperience;
