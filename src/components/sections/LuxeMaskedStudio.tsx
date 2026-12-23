"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

const HERO_IMAGE = "/images/luxe/shop-interior.jpg";
const SECTION2_IMAGE = "/images/luxe/ambiance.jpg";
const SECTION3_IMG1 = "/images/luxe/shave.jpg";
const SECTION3_IMG2 = "/images/luxe/beard.jpg";
const SECTION3_BG = "/images/luxe/chair-close.jpg";

const featureBars = ["מספריים יפניות", "ציוד פרימיום", "צוות חם"] as const;

const services = [
  { name: "תספורת\nחתימה", num: "01", active: true },
  { name: "גילוח\nחם", num: "02", active: false },
  { name: "פיסול\nזקן", num: "03", active: false },
  { name: "חבילת\nלוקס", num: null, active: false },
] as const;

type MaskPos = { x: number; y: number; sw: number; sh: number };

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return mobile;
}

function useImageWidth(src: string, sectionHeight: number) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!sectionHeight) return;
    const img = new Image();
    img.onload = () => {
      setWidth(img.naturalWidth * (sectionHeight / Math.max(img.naturalHeight, 1)));
    };
    img.src = src;
  }, [src, sectionHeight]);
  return width;
}

function useMaskPositions(
  sectionRef: RefObject<HTMLElement | null>,
  cardRefs: RefObject<(HTMLDivElement | null)[]>,
) {
  const [positions, setPositions] = useState<MaskPos[]>([]);
  const [sectionSize, setSectionSize] = useState({ w: 0, h: 0 });

  const measure = useCallback(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current;
    if (!section || !cards) return;
    const sRect = section.getBoundingClientRect();
    setSectionSize({ w: sRect.width, h: sRect.height });
    const next: MaskPos[] = cards.map((card) => {
      if (!card) return { x: 0, y: 0, sw: sRect.width, sh: sRect.height };
      const r = card.getBoundingClientRect();
      return {
        x: r.left - sRect.left,
        y: r.top - sRect.top,
        sw: sRect.width,
        sh: sRect.height,
      };
    });
    setPositions(next);
  }, [sectionRef, cardRefs]);

  useLayoutEffect(() => {
    measure();
    const section = sectionRef.current;
    if (!section) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(section);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, sectionRef]);

  return { positions, sectionSize };
}

function useStaggeredReveal(count: number, threshold = 0.15) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const getAnimStyle = (index: number): CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms`,
  });

  return { containerRef, getAnimStyle, count };
}

type MaskedCardProps = {
  bgImage: string;
  position?: MaskPos;
  imageWidth: number;
  focalX: number;
  className?: string;
  children?: ReactNode;
  cardRef?: (el: HTMLDivElement | null) => void;
  style?: CSSProperties;
};

function MaskedCard({
  bgImage,
  position,
  imageWidth,
  focalX,
  className = "",
  children,
  cardRef,
  style,
}: MaskedCardProps) {
  const pos = position ?? { x: 0, y: 0, sw: 1, sh: 1 };
  const overflow = imageWidth > pos.sw ? imageWidth - pos.sw : 0;
  const focalOffset = overflow * focalX;
  const bg: CSSProperties = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: `auto ${pos.sh}px`,
    backgroundPosition: `-${pos.x + focalOffset}px -${pos.y}px`,
    backgroundRepeat: "no-repeat",
  };

  return (
    <div
      ref={cardRef}
      className={className}
      style={{ ...bg, ...style }}
    >
      {children}
    </div>
  );
}

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [n, setN] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      setN(step);
      if (step >= 100) {
        window.clearInterval(id);
        window.setTimeout(() => setExiting(true), 200);
        window.setTimeout(() => onComplete(), 900);
      }
    }, 20);
    return () => window.clearInterval(id);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-start bg-white transition-opacity duration-700 ${exiting ? "opacity-0" : "opacity-100"}`}
      aria-hidden
    >
      <p className="p-6 md:p-10 text-7xl md:text-9xl font-bold tabular-nums leading-none text-black">
        <bdi dir="ltr">{n}</bdi>
      </p>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = ["בית", "שירותים", "אודות", "גלריה", "צור קשר"] as const;

  return (
    <>
      <header
        className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between bg-white/80 px-4 py-2 backdrop-blur-md md:px-6 md:py-3"
        dir="rtl"
      >
        <div className="flex flex-col">
          <span className="text-xl md:text-2xl font-extrabold uppercase tracking-tight leading-none text-black">
            Luxe
          </span>
          <span className="-mt-1.5 md:-mt-2 text-xl md:text-2xl font-extrabold uppercase tracking-tight leading-none text-black">
            Barber
          </span>
          <span className="mt-1.5 md:mt-2 text-[8px] md:text-[9px] font-medium leading-none text-black/70">
            מספרה יוקרתית · אלעד
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button
            type="button"
            className="rounded-full border border-black bg-white px-6 py-3 text-sm font-semibold text-black transition-colors duration-200 hover:bg-black hover:text-white"
          >
            תפריט
          </button>
          <span className="text-sm font-semibold text-black">תור דחוף</span>
        </div>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={open ? "סגור תפריט" : "פתח תפריט"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "translate-y-0 rotate-45" : "-translate-y-2"}`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"}`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "translate-y-0 -rotate-45" : "translate-y-2"}`}
          />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-40 md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        dir="rtl"
      >
        <button
          type="button"
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          aria-label="סגור"
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <nav className="flex h-full flex-col justify-center gap-1 px-8">
            {links.map((label, i) => (
              <a
                key={label}
                href={`#luxe-${i}`}
                className={`text-4xl font-bold text-black transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] hover:text-neutral-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <div
              className={`mt-8 border-t border-neutral-200 pt-8 transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
              style={{ transitionDelay: open ? "450ms" : "0ms" }}
            >
              <p className="mb-4 text-sm font-semibold text-black">תור דחוף</p>
              <a
                href="#luxe-book"
                className="block w-full rounded-full bg-black px-6 py-4 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-neutral-800"
                onClick={() => setOpen(false)}
              >
                קביעת תור
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

/**
 * Dental-style masked mosaic — barbershop plates only.
 */
export function LuxeMaskedStudio() {
  const [showSplash, setShowSplash] = useState(true);
  const mobile = useIsMobile();
  const s1Reveal = useStaggeredReveal(4);
  const s2Reveal = useStaggeredReveal(4);
  const s3Reveal = useStaggeredReveal(4);

  const section1Ref = useRef<HTMLElement | null>(null);
  const section2Ref = useRef<HTMLElement | null>(null);
  const s1Cards = useRef<(HTMLDivElement | null)[]>([]);
  const s2Cards = useRef<(HTMLDivElement | null)[]>([]);

  const setS1Ref = (i: number) => (el: HTMLDivElement | null) => {
    s1Cards.current[i] = el;
  };
  const setS2Ref = (i: number) => (el: HTMLDivElement | null) => {
    s2Cards.current[i] = el;
  };

  const mergeS1 = useCallback(
    (node: HTMLElement | null) => {
      section1Ref.current = node;
      s1Reveal.containerRef.current = node;
    },
    [s1Reveal.containerRef],
  );
  const mergeS2 = useCallback(
    (node: HTMLElement | null) => {
      section2Ref.current = node;
      s2Reveal.containerRef.current = node;
    },
    [s2Reveal.containerRef],
  );

  const { positions: p1, sectionSize: size1 } = useMaskPositions(section1Ref, s1Cards);
  const { positions: p2, sectionSize: size2 } = useMaskPositions(section2Ref, s2Cards);
  const imgW1 = useImageWidth(HERO_IMAGE, size1.h);
  const imgW2 = useImageWidth(SECTION2_IMAGE, size2.h);
  const focal1 = mobile ? 0.7 : 0.8;
  const focal2 = mobile ? 0.65 : 0.8;

  return (
    <div className="bg-white" dir="rtl" lang="he">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar />

      {/* SECTION 1 */}
      <section
        ref={mergeS1}
        id="luxe-0"
        className="flex h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-24 pb-1.5 md:gap-2 md:px-5 md:pt-24 md:pb-2"
      >
        {featureBars.map((label, i) => (
          <MaskedCard
            key={label}
            bgImage={HERO_IMAGE}
            position={p1[i]}
            imageWidth={imgW1}
            focalX={focal1}
            cardRef={setS1Ref(i)}
            className="relative h-14 md:h-20 w-full shrink-0 overflow-hidden rounded-xl md:rounded-2xl"
            style={s1Reveal.getAnimStyle(i)}
          >
            <span className="relative z-10 flex h-full items-center justify-center text-center text-lg md:text-3xl font-bold text-black">
              {label}
            </span>
          </MaskedCard>
        ))}

        <MaskedCard
          bgImage={HERO_IMAGE}
          position={p1[3]}
          imageWidth={imgW1}
          focalX={focal1}
          cardRef={setS1Ref(3)}
          className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl md:rounded-2xl"
          style={s1Reveal.getAnimStyle(3)}
        >
          <p className="absolute top-4 right-4 md:top-7 md:right-7 z-10 max-w-[200px] md:max-w-[300px] text-xs md:text-sm font-semibold leading-4 md:leading-5 text-black">
            שירותי ספרות מקצועיים
            <br />
            עם הכלים של היום
          </p>
          <div className="absolute bottom-5 right-3 md:bottom-8 md:right-4 z-10">
            <span className="mb-1 md:mb-2 block text-xs md:text-sm font-semibold text-black">
              מספרה יוקרתית באלעד
            </span>
            <h1 className="text-[clamp(3rem,11vw,11rem)] font-bold leading-[0.79] tracking-tight text-black">
              Luxe
              <br />
              Care
            </h1>
          </div>
          <span className="absolute bottom-6 left-4 md:bottom-10 md:left-8 z-10 text-xs md:text-sm font-semibold text-white">
            ייעוץ ראשון חינם
          </span>
        </MaskedCard>
      </section>

      {/* SECTION 2 */}
      <section
        ref={mergeS2}
        id="luxe-1"
        className="flex min-h-screen md:h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:gap-2 md:px-5 md:pt-2 md:pb-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_auto_auto_auto] gap-1.5 md:grid-cols-2 md:grid-rows-[1fr_1fr_0.8fr] md:gap-2">
          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={p2[0]}
            imageWidth={imgW2}
            focalX={focal2}
            cardRef={setS2Ref(0)}
            className="relative min-h-[160px] md:min-h-0 overflow-hidden rounded-xl md:rounded-2xl"
            style={s2Reveal.getAnimStyle(0)}
          >
            <h2 className="absolute top-4 right-5 md:top-6 md:right-7 z-10 text-2xl md:text-3xl font-bold text-white md:text-black">
              גלריית חיוכים
            </h2>
            <p className="absolute bottom-4 right-5 md:bottom-6 md:right-7 z-10 text-xs md:text-sm font-semibold text-white md:text-black">
              העבודה הקוסמטית שלנו
            </p>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={p2[1]}
            imageWidth={imgW2}
            focalX={focal2}
            cardRef={setS2Ref(1)}
            className="relative min-h-[200px] md:min-h-0 md:row-span-2 overflow-hidden rounded-xl md:rounded-2xl"
            style={s2Reveal.getAnimStyle(1)}
          >
            <p className="absolute bottom-16 right-5 md:bottom-20 md:right-7 z-10 text-xs md:text-sm font-semibold leading-4 md:leading-5 text-white">
              רוצים מראה חדש?
              <br />
              התקשרו לשדרוג חיוך.
            </p>
            <a
              href="#luxe-book"
              className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-10 rounded-full bg-white px-5 py-3 md:px-8 md:py-5 text-base md:text-xl font-bold text-black transition-transform hover:scale-105"
            >
              התקשרו
            </a>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={p2[2]}
            imageWidth={imgW2}
            focalX={focal2}
            cardRef={setS2Ref(2)}
            className="relative min-h-[160px] md:min-h-0 overflow-hidden rounded-xl md:rounded-2xl"
            style={s2Reveal.getAnimStyle(2)}
          >
            <h2 className="absolute top-4 right-5 md:top-6 md:right-7 z-10 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.9] text-white md:text-black">
              חידוש
              <br />
              מראה
            </h2>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={p2[3]}
            imageWidth={imgW2}
            focalX={focal2}
            cardRef={setS2Ref(3)}
            className="relative col-span-1 md:col-span-2 min-h-[200px] md:min-h-0 overflow-hidden rounded-xl md:rounded-2xl"
            style={s2Reveal.getAnimStyle(3)}
          >
            <div className="absolute inset-0 z-10 flex flex-wrap md:flex-nowrap gap-1.5 md:gap-2 p-2 md:p-3">
              {services.map((svc) => (
                <div
                  key={svc.name}
                  className={`flex min-w-[calc(50%-4px)] md:min-w-0 flex-1 flex-col justify-between rounded-xl md:rounded-2xl p-3 md:p-5 ${svc.active ? "bg-white/90 backdrop-blur-md" : "bg-white/20 backdrop-blur-xl"}`}
                >
                  <h3
                    className={`whitespace-pre-line text-xl md:text-4xl font-bold leading-[1.05] ${svc.active ? "text-black" : "text-white"}`}
                  >
                    {svc.name}
                  </h3>
                  {svc.num ? (
                    <span
                      className={`self-start flex h-8 w-8 md:h-12 md:w-12 items-center justify-center rounded-full border text-xs md:text-sm font-semibold ${svc.active ? "border-black text-black" : "border-white text-white"}`}
                    >
                      <bdi dir="ltr">{svc.num}</bdi>
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </MaskedCard>
        </div>
      </section>

      {/* SECTION 3 */}
      <section
        ref={s3Reveal.containerRef}
        id="luxe-book"
        className="flex min-h-screen md:h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:gap-2 md:px-5 md:pt-2 md:pb-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-2 gap-1.5 md:gap-2">
          <div className="flex min-h-0 flex-col gap-1.5 md:gap-2">
            <div
              className="flex min-h-[180px] md:min-h-0 flex-[1.2] flex-col justify-between rounded-xl md:rounded-2xl bg-stone-50 p-5 md:p-7"
              style={s3Reveal.getAnimStyle(0)}
            >
              <h2 className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[0.95] text-black">
                אמנות
                <br />
                הגילוח
              </h2>
              <p className="text-xs md:text-sm font-semibold text-black">
                דיוק בכל פרט
              </p>
            </div>

            <div
              className="flex min-h-[140px] md:min-h-0 flex-1 gap-1.5 md:gap-2"
              style={s3Reveal.getAnimStyle(1)}
            >
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <img
                  src={SECTION3_IMG1}
                  alt="גילוח במגבת חמה — הדמיה"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <img
                  src={SECTION3_IMG2}
                  alt="פיסול זקן — הדמיה"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div
              className="flex min-h-[160px] md:min-h-0 flex-[0.8] items-end justify-between rounded-xl md:rounded-2xl bg-zinc-200 p-5 md:p-7"
              style={s3Reveal.getAnimStyle(2)}
            >
              <div>
                <p className="mb-2 md:mb-3 text-xs md:text-sm font-semibold text-black">
                  ייעוץ
                </p>
                <h3 className="text-xl md:text-3xl font-bold leading-6 md:leading-8 text-black">
                  שירותי
                  <br />
                  חידוש
                  <br />
                  מראה
                </h3>
              </div>
              <a
                href="https://wa.me/972500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-5 py-3 md:px-8 md:py-5 text-base md:text-xl font-bold text-black transition-transform hover:scale-105"
              >
                קביעת תור
              </a>
            </div>
          </div>

          <div
            className="relative min-h-[350px] md:min-h-0 overflow-hidden rounded-xl md:rounded-2xl"
            style={s3Reveal.getAnimStyle(3)}
          >
            <img
              src={SECTION3_BG}
              alt="כיסא מספרה — הדמיה"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 right-3 left-3 md:bottom-5 md:right-5 md:left-5 flex gap-1.5 md:gap-2">
              <div className="flex h-36 md:h-52 flex-1 flex-col justify-between rounded-xl md:rounded-2xl bg-white p-3 md:p-5">
                <h4 className="text-lg md:text-2xl font-bold leading-5 md:leading-7 text-black">
                  תהליך
                  <br />
                  התספורת
                  <br />
                  המדויקת
                </h4>
                <span className="flex h-9 w-9 md:h-12 md:w-12 self-start items-center justify-center rounded-full border border-black">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="rotate-[-45deg]" aria-hidden>
                    <path d="M1 7h12m0 0L8 2m5 5L8 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              <div className="flex h-36 md:h-52 flex-1 flex-col justify-between rounded-xl md:rounded-2xl bg-white/20 p-3 md:p-5 backdrop-blur-xl">
                <h4 className="text-lg md:text-2xl font-bold leading-5 md:leading-7 text-white">
                  טיפול
                  <br />
                  אחרי
                  <br />
                  התספורת
                </h4>
                <span className="flex h-9 w-9 md:h-12 md:w-12 self-start items-center justify-center rounded-full border border-white text-white">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="rotate-[-45deg]" aria-hidden>
                    <path d="M1 7h12m0 0L8 2m5 5L8 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LuxeMaskedStudio;
