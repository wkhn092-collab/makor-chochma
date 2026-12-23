"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/motion/gsap";

const ASSETS = {
  surface: "/images/services/dark-surface.jpg",
  tool: "/images/services/tool.png",
  steam: "/images/services/steam.jpg",
} as const;

const SERVICES = [
  {
    name: "Signature Cut",
    detail: "Consultation, precision scissor work, and a finishing ritual.",
    price: "₪180",
  },
  {
    name: "Hot Towel Shave",
    detail: "Straight-razor pass with warm towels and calming oils.",
    price: "₪140",
  },
  {
    name: "Beard Sculpting",
    detail: "Line, shape, and soft-edge balance for a clean profile.",
    price: "₪110",
  },
] as const;

export type MacroServicesProps = {
  eyebrow?: string;
  title?: string;
  accent?: string;
  className?: string;
};

/**
 * Apple-style sticky macro parallax that follows the Luxe Hero.
 * Dark surface fades in over the first 10% of scroll; the tool rises faster
 * than the background type while steam drifts on screen blend.
 * Preview: /demo/luxe-barber-hero
 */
export function MacroServices({
  eyebrow = "THE CRAFT",
  title = "THE ART OF THE SHAVE",
  accent = "PRECISION",
  className = "",
}: MacroServicesProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLImageElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const toolRef = useRef<HTMLImageElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const steamRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const runway = runwayRef.current;
      const sticky = stickyRef.current;
      const surface = surfaceRef.current;
      const type = typeRef.current;
      const tool = toolRef.current;
      const details = detailsRef.current;
      const steam = steamRef.current;
      if (!runway || !sticky || !surface || !type || !tool || !details || !steam) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const reduce = prefersReducedMotion();

      gsap.set(surface, { opacity: 0, scale: 1.1 });
      gsap.set(type, { yPercent: 18, opacity: 0.55 });
      gsap.set(tool, { y: "100vh", rotate: -18, scale: 1 });
      gsap.set(details, { opacity: 0, y: 36 });
      gsap.set(steam, { opacity: 0, scale: 1.08 });

      if (reduce) {
        gsap.set(surface, { opacity: 1, scale: 1 });
        gsap.set(type, { yPercent: 0, opacity: 0.85 });
        gsap.set(tool, { y: 0, rotate: -12, scale: 0.85 });
        gsap.set(details, { opacity: 1, y: 0 });
        gsap.set(steam, { opacity: 0.4, scale: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (ctx) => {
          const { isMobile } = ctx.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          gsap.set(tool, {
            scale: isMobile ? 0.72 : 1.05,
            xPercent: isMobile ? -8 : 12,
          });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: runway,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          /* First 10%: surface fades in — soft handoff from the hero. */
          tl.to(surface, { opacity: 1, duration: 0.1 }, 0);
          tl.to(surface, { scale: 1, duration: 1 }, 0);

          tl.to(type, { yPercent: -8, opacity: 0.9, duration: 1 }, 0);

          /* Tool moves faster than type — stronger parallax. */
          tl.to(
            tool,
            {
              y: isMobile ? "8vh" : "0vh",
              rotate: isMobile ? -10 : -14,
              duration: 0.72,
            },
            0.08,
          );

          tl.to(steam, { opacity: 0.4, scale: 1.02, xPercent: 4, duration: 1 }, 0);
          tl.to(steam, { yPercent: -6, duration: 1 }, 0);

          tl.to(
            details,
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
            },
            0.28,
          );
        },
      );

      return () => mm.revert();
    },
    { scope: runwayRef, dependencies: [eyebrow, title, accent] },
  );

  return (
    <section
      ref={runwayRef}
      id="macro-services"
      className={`services-runway relative bg-[#0A0A0A] text-[#F5F5F7] ${className}`}
      style={{ minHeight: "200vh" }}
      aria-label="Services — the art of the shave"
    >
      <div
        ref={stickyRef}
        className="services-sticky sticky top-0 h-[100svh] min-h-[560px] overflow-hidden md:min-h-[640px]"
      >
        {/* z-0 — obsidian marble */}
        <img
          ref={surfaceRef}
          src={ASSETS.surface}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover"
        />

        {/* Soft ink wash so type / tool stay readable */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.55)_70%,rgba(10,10,10,0.88)_100%)]"
        />

        {/* z-10 — massive background typography */}
        <div
          ref={typeRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start justify-center px-6 md:px-14"
          aria-hidden="true"
        >
          <p
            className="mb-3 text-[0.7rem] tracking-[0.35em] text-[#D4AF37] uppercase md:mb-4"
            style={{
              fontFamily: 'Manrope, Heebo, system-ui, sans-serif',
              fontWeight: 500,
            }}
          >
            {eyebrow}
          </p>
          <p
            className="max-w-[16ch] text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.95] text-white/90 md:max-w-none"
            style={{
              fontFamily: '"Instrument Serif", "Frank Ruhl Libre", Georgia, serif',
              fontWeight: 400,
            }}
          >
            {title}
          </p>
          <p
            className="mt-2 text-[clamp(1.4rem,3.5vw,3rem)] tracking-[0.18em] text-white/35 uppercase"
            style={{
              fontFamily: 'Manrope, Heebo, system-ui, sans-serif',
              fontWeight: 600,
            }}
          >
            {accent}
          </p>
        </div>

        {/* z-20 — macro tool */}
        <img
          ref={toolRef}
          src={ASSETS.tool}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-auto w-[min(92vw,720px)] max-w-none -translate-x-1/2 -translate-y-1/2 select-none drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)] md:w-[min(58vw,900px)]"
        />

        {/* z-30 — service details */}
        <div
          ref={detailsRef}
          className="absolute inset-x-0 bottom-[7svh] z-30 flex flex-col gap-4 px-6 md:inset-x-auto md:right-10 md:bottom-[12svh] md:w-[min(280px,22vw)] md:gap-5 md:px-0"
        >
          <h2 className="sr-only">Services</h2>
          {SERVICES.map((item) => (
            <article
              key={item.name}
              className="border border-[rgba(212,175,55,0.22)] bg-[rgba(10,10,10,0.45)] px-4 py-3 backdrop-blur-[6px] md:px-5 md:py-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className="text-[15px] tracking-wide text-[#F5F5F7]"
                  style={{
                    fontFamily: 'Manrope, Heebo, system-ui, sans-serif',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </h3>
                <span
                  className="text-[22px] leading-none text-[#D4AF37]"
                  style={{
                    fontFamily:
                      '"Instrument Serif", "Frank Ruhl Libre", Georgia, serif',
                    fontWeight: 400,
                  }}
                >
                  {item.price}
                </span>
              </div>
              <p
                className="mt-1.5 max-w-[36ch] text-[12.5px] leading-relaxed text-[rgba(245,245,247,0.66)] md:max-w-none"
                style={{
                  fontFamily: 'Manrope, Heebo, system-ui, sans-serif',
                  fontWeight: 400,
                }}
              >
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        {/* z-40 — steam (screen) */}
        <img
          ref={steamRef}
          src={ASSETS.steam}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-40 h-full w-full select-none object-cover mix-blend-screen"
        />
      </div>
    </section>
  );
}

export default MacroServices;
