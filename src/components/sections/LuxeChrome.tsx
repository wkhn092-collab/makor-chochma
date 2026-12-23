"use client";

const WA =
  "https://wa.me/972500000000?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%95%D7%A2%20%D7%AA%D7%95%D7%A8%20%D7%91%D7%9C%D7%95%D7%A7%D7%A1";

const NAV = [
  { href: "#lx-atelier", label: "האטלייה" },
  { href: "#lx-craft", label: "הטקס" },
  { href: "#lx-menu", label: "תפריט" },
  { href: "#lx-book", label: "תור" },
] as const;

export function LuxeHeader() {
  return (
    <header className="lx-header" dir="rtl" lang="he">
      <a className="lx-header__brand" href="#top">
        <span className="lx-header__mark">LUXE</span>
        <span className="lx-header__sub">BARBER</span>
      </a>
      <nav className="lx-header__nav" aria-label="ניווט ראשי">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="lx-btn lx-btn--primary lx-header__cta" href={WA} target="_blank" rel="noopener noreferrer">
        קביעת תור
      </a>
    </header>
  );
}

export function LuxeFooter() {
  return (
    <footer className="lx-footer" dir="rtl" lang="he">
      <div className="lx-footer__orb" aria-hidden />
      <div className="lx-footer__grid">
        <div className="lx-footer__brand">
          <p className="lx-footer__logo">LUXE</p>
          <p className="lx-footer__tag">
            כיסא אחד. ארבעים וחמש דקות.
            <br />
            פלדה יפנית. מגבת חמה. שמכם על הדלת.
          </p>
          <a className="lx-btn lx-btn--primary" href={WA} target="_blank" rel="noopener noreferrer">
            וואטסאפ · תור עכשיו
          </a>
        </div>
        <div className="lx-footer__col">
          <p className="lx-footer__h">ניווט</p>
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="lx-footer__col">
          <p className="lx-footer__h">שעות</p>
          <p>א׳–ה׳ · 09:00–20:00</p>
          <p>ו׳ · 09:00–13:00</p>
          <p>שבת · סגור</p>
        </div>
        <div className="lx-footer__col">
          <p className="lx-footer__h">סטודיו</p>
          <p>רח׳ הדוגמה 12</p>
          <p>תל אביב</p>
          <a href="tel:+972500000000">050-000-0000</a>
        </div>
      </div>
      <div className="lx-footer__bar">
        <span>© {new Date().getFullYear()} LUXE Barber · הדמיה</span>
        <span className="lx-footer__gold-line" aria-hidden />
        <span>ביטול עד 12 שעות לפני</span>
      </div>
    </footer>
  );
}
