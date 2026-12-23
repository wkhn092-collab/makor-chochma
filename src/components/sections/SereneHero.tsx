"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/motion/gsap";

const PARTICLE_COUNT = 26;

type ParticleSeed = {
  id: number;
  left: string;
  top: string;
  size: number;
  blur: number;
  opacity: number;
};

function seedParticles(count: number): ParticleSeed[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: `${8 + ((id * 37) % 84)}%`,
    top: `${12 + ((id * 53) % 76)}%`,
    size: 1.5 + (id % 5) * 0.55,
    blur: 0.6 + (id % 4) * 0.45,
    opacity: 0.15 + (id % 6) * 0.08,
  }));
}

export type SereneHeroProps = {
  brand?: string;
  headline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  scrollLabel?: string;
  videoSrc?: string;
  className?: string;
};

/**
 * Ultra-minimalist villa-retreat hero.
 * Layer stack: video → ambient veil → dust particles → typography/UI.
 * Preview: /demo/serene-hero
 */
export function SereneHero({
  brand = "AURA",
  headline = "SANCTUARY OF SILENCE",
  ctaLabel = "Reserve",
  ctaHref = "#reserve",
  scrollLabel = "Discover",
  videoSrc = "/videos/serene-hero/villa.mp4",
  className = "",
}: SereneHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const particleRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const particles = useMemo(() => seedParticles(PARTICLE_COUNT), []);

  /** Defer <video> until after hydration — avoids autoPlay/muted SSR mismatches. */
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    setVideoReady(true);
  }, []);

  useGSAP(
    () => {
      if (!videoReady) return;

      const reduce = prefersReducedMotion();
      const videoWrap = videoWrapRef.current;
      const headlineEl = headlineRef.current;
      const nav = navRef.current;
      const scroll = scrollRef.current;
      const line = lineRef.current;
      if (!videoWrap || !headlineEl || !nav || !scroll || !line) return;

      const videoEl = videoWrap.querySelector("video");
      videoEl?.play().catch(() => undefined);

      const dust = particleRefs.current.filter(Boolean) as HTMLSpanElement[];

      gsap.set(videoWrap, { opacity: 0 });
      gsap.set(headlineEl, { opacity: 0, y: 30 });
      gsap.set([nav, scroll], { opacity: 0, y: 12 });
      gsap.set(dust, { opacity: 0 });

      if (reduce) {
        gsap.set(videoWrap, { opacity: 1 });
        gsap.set(headlineEl, { opacity: 1, y: 0 });
        gsap.set([nav, scroll], { opacity: 1, y: 0 });
        gsap.set(dust, { opacity: 0.35 });
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .to(videoWrap, { opacity: 1, duration: 3, ease: "power2.inOut" }, 0)
        .to(
          headlineEl,
          { opacity: 1, y: 0, duration: 2.5, ease: "power3.out" },
          1.1,
        )
        .to(
          [nav, scroll],
          { opacity: 1, y: 0, duration: 1.4, stagger: 0.18, ease: "power2.out" },
          2.2,
        );

      /* Floating dust — slow rise, horizontal drift, pulsing glow */
      dust.forEach((el, i) => {
        const seed = particles[i];
        if (!seed) return;

        const driftX = gsap.utils.random(-40, 40);
        const riseY = gsap.utils.random(-90, -160);
        const duration = gsap.utils.random(9, 16);
        const delay = gsap.utils.random(0, 4);

        gsap.set(el, {
          opacity: seed.opacity,
          x: 0,
          y: 0,
        });

        gsap.to(el, {
          x: driftX,
          y: riseY,
          duration,
          delay,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(el, {
          opacity: gsap.utils.random(0.08, 0.55),
          duration: gsap.utils.random(2.5, 5),
          delay,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      /* Scroll indicator pulse */
      gsap.fromTo(
        line,
        { scaleY: 1, transformOrigin: "top center" },
        {
          scaleY: 0.35,
          duration: 1.4,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1,
        },
      );

      /* Headline parallax on scroll */
      gsap.to(headlineEl, {
        yPercent: -50,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    {
      scope: rootRef,
      dependencies: [particles, videoReady],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={rootRef}
      className={`relative isolate h-[100svh] w-full overflow-hidden bg-black text-white ${className}`}
      aria-label={`${brand} villa retreat`}
      lang="en"
      dir="ltr"
    >
      {/* z-0 — Background video */}
      <div ref={videoWrapRef} className="absolute inset-0 z-0 opacity-0">
        {videoReady ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
            aria-hidden
          />
        ) : null}
      </div>

      {/* z-10 — Ambient overlay + top navbar veil */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-black/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-black/45 via-black/15 to-transparent"
        aria-hidden
      />

      {/* z-20 — Particle dust */}
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        aria-hidden
      >
        {particles.map((p, i) => (
          <span
            key={p.id}
            ref={(el) => {
              particleRefs.current[i] = el;
            }}
            className="absolute rounded-full bg-white will-change-transform"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: 0,
              filter: `blur(${p.blur}px)`,
              boxShadow: `0 0 ${p.blur * 3}px rgba(255, 236, 200, 0.55)`,
            }}
          />
        ))}
      </div>

      {/* z-30 — Typography & UI */}
      <div className="absolute inset-0 z-30 flex flex-col">
        <nav
          ref={navRef}
          className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-7 opacity-0 sm:px-10 md:px-14"
          aria-label="Primary"
        >
          <a
            href="#top"
            className="text-[0.72rem] font-medium tracking-[0.42em] text-white uppercase"
            style={{ fontFamily: "var(--font-serene-sans)" }}
          >
            {brand}
          </a>
          <a
            href={ctaHref}
            className="group relative text-[0.72rem] font-medium tracking-[0.28em] text-white uppercase"
            style={{ fontFamily: "var(--font-serene-sans)" }}
          >
            {ctaLabel}
            <span
              className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-white/85 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              aria-hidden
            />
          </a>
        </nav>

        <div className="flex flex-1 items-center justify-center px-6 pb-[8vh] sm:px-10">
          <h1
            ref={headlineRef}
            className="max-w-[18ch] text-center text-[clamp(1.65rem,4.8vw,3.75rem)] leading-[1.15] font-normal tracking-[0.28em] text-white uppercase opacity-0 sm:tracking-[0.36em]"
            style={{ fontFamily: "var(--font-serene-serif)" }}
          >
            {headline}
          </h1>
        </div>

        <div
          ref={scrollRef}
          className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 opacity-0 sm:bottom-10"
        >
          <span
            className="text-[0.62rem] tracking-[0.38em] text-white/75 uppercase"
            style={{ fontFamily: "var(--font-serene-sans)" }}
          >
            {scrollLabel}
          </span>
          <span
            ref={lineRef}
            className="block h-10 w-px bg-white/70 will-change-transform"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
