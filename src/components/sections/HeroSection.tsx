"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/motion/gsap";

/** Scroll progress breakpoints matching the barber-chair timeline. */
const PHASE = {
  introEnd: 0.2,
  spinEnd: 0.7,
} as const;

const COLORS = {
  obsidian: "#0c1626",
  gold: "#c9a66b",
  offWhite: "#efe9de",
} as const;

export type HeroSectionProps = {
  /** Scrubbed background video (H.264 MP4 recommended). */
  videoSrc?: string;
  brandTitle?: string;
  finalHeadline?: string;
  finalSubtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  scrollHint?: string;
  className?: string;
};

/**
 * Luxury scroll-scrubbed video hero.
 * Outer track is 350vh; the viewport stays sticky at 100vh while ScrollTrigger
 * drives `video.currentTime` through the chair spin → reveal sequence.
 */
export function HeroSection({
  videoSrc = "/videos/luxe-barber-hero.mp4",
  brandTitle = "LUXE BARBER STUDIO",
  finalHeadline = "DEFINING YOUR LOOK",
  finalSubtitle = "Precision Cuts & Traditional Craftsmanship",
  ctaLabel = "Book Your Experience",
  ctaHref = "#book",
  scrollHint = "Scroll to Reveal",
  className = "",
}: HeroSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  /** ScrollTrigger writes 0–1 here; the rAF loop lerps toward it for smooth seeks. */
  const targetProgress = useRef(0);
  const smoothProgress = useRef(0);
  const rafRef = useRef(0);

  const reduceMotion = prefersReducedMotion();
  const [videoReady, setVideoReady] = useState(false);

  /* Smooth seek loop — avoids stutter from raw currentTime jumps across browsers. */
  useEffect(() => {
    if (reduceMotion) return;

    let alive = true;
    const LERP = 0.18;
    const SEEK_EPS = 0.033;

    const tick = () => {
      if (!alive) return;

      const video = videoRef.current;
      smoothProgress.current +=
        (targetProgress.current - smoothProgress.current) * LERP;

      if (
        video &&
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const clamped = gsap.utils.clamp(0, 1, smoothProgress.current);
        const next = Math.min(clamped * video.duration, video.duration - 0.04);
        if (Math.abs(video.currentTime - next) >= SEEK_EPS && !video.seeking) {
          try {
            video.currentTime = next;
          } catch {
            /* Decoder may reject seeks while buffers settle. */
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion, videoSrc]);

  useGSAP(
    () => {
      const track = trackRef.current;
      const video = videoRef.current;
      const intro = introRef.current;
      const finalLayer = finalRef.current;
      const hint = hintRef.current;
      if (!track || !video || !intro || !finalLayer || !hint) return;

      gsap.registerPlugin(ScrollTrigger);

      const syncMeta = () => {
        video.pause();
        const ok = Number.isFinite(video.duration) && video.duration > 0;
        setVideoReady(ok);
        if (reduceMotion && ok) {
          video.currentTime = video.duration;
        }
      };

      if (video.readyState >= 1) syncMeta();
      video.addEventListener("loadedmetadata", syncMeta);

      gsap.set(intro, { autoAlpha: 1, scale: 1, filter: "blur(0px)" });
      gsap.set(hint, { autoAlpha: 1, y: 0 });
      gsap.set(finalLayer, { autoAlpha: 0, y: 36, filter: "blur(8px)" });

      if (reduceMotion) {
        gsap.set(intro, { autoAlpha: 0 });
        gsap.set(hint, { autoAlpha: 0 });
        gsap.set(finalLayer, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        return () => video.removeEventListener("loadedmetadata", syncMeta);
      }

      const applyPhase = (progress: number) => {
        targetProgress.current = progress;

        /* 0 → 20%: hold intro brand; begin fade as spin starts. */
        const introFade = gsap.utils.clamp(
          0,
          1,
          gsap.utils.mapRange(PHASE.introEnd, 0.45, 0, 1, progress),
        );
        gsap.set(intro, {
          autoAlpha: 1 - introFade,
          scale: 1 - introFade * 0.08,
          filter: `blur(${introFade * 12}px)`,
        });
        gsap.set(hint, {
          autoAlpha: 1 - gsap.utils.clamp(0, 1, progress / PHASE.introEnd),
          y: progress * 24,
        });

        /* 70 → 100%: final headline + CTA pin into focus. */
        const finalReveal = gsap.utils.clamp(
          0,
          1,
          gsap.utils.mapRange(PHASE.spinEnd, 0.92, 0, 1, progress),
        );
        gsap.set(finalLayer, {
          autoAlpha: finalReveal,
          y: (1 - finalReveal) * 36,
          filter: `blur(${(1 - finalReveal) * 8}px)`,
        });
      };

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyPhase(self.progress),
      });

      applyPhase(st.progress);

      return () => {
        video.removeEventListener("loadedmetadata", syncMeta);
        st.kill();
      };
    },
    {
      scope: trackRef,
      dependencies: [videoSrc, reduceMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={trackRef}
      data-luxe-hero
      className={`relative h-[350vh] w-full ${className}`}
      style={{ backgroundColor: COLORS.obsidian }}
      aria-label="Luxe Barber Studio scroll hero"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Fallback while metadata loads */}
        <div
          className="absolute inset-0 z-0"
          style={{ backgroundColor: COLORS.obsidian }}
          aria-hidden
        />

        <video
          ref={videoRef}
          className="absolute inset-0 z-0 h-full w-full scale-[1.18] object-cover"
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate noremoteplayback"
          onContextMenu={(e) => e.preventDefault()}
          aria-hidden
        />

        {/* Soft premium dim — navy/gold wash, not crushed black */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,22,38,0.55) 0%, transparent 28%, transparent 58%, rgba(12,22,38,0.72) 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(12,22,38,0.45) 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-40"
          style={{
            background:
              "linear-gradient(105deg, rgba(201,166,107,0.12), transparent 40%, rgba(12,22,38,0.2))",
          }}
          aria-hidden
        />

        {/* Phase 1 — brand overlay */}
        <div
          ref={introRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
        >
          <p
            className="mb-4 text-[0.68rem] font-medium tracking-[0.42em] uppercase"
            style={{
              color: COLORS.gold,
              fontFamily: "var(--font-luxe-sans), system-ui, sans-serif",
            }}
          >
            Est. Atelier
          </p>
          <h1
            className="max-w-[16ch] text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.02em]"
            style={{
              color: COLORS.offWhite,
              fontFamily: "var(--font-luxe-serif), Georgia, serif",
              textShadow: "0 2px 40px rgba(0,0,0,0.55)",
            }}
          >
            {brandTitle.split(" ").map((word, i, arr) => (
              <span key={`${word}-${i}`}>
                <span
                  style={
                    i === arr.length - 1 ? { color: COLORS.gold } : undefined
                  }
                >
                  {word}
                </span>
                {i < arr.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
        </div>

        <p
          ref={hintRef}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-[0.65rem] tracking-[0.35em] uppercase"
          style={{
            color: "rgba(245,245,247,0.55)",
            fontFamily: "var(--font-luxe-sans), system-ui, sans-serif",
          }}
        >
          {scrollHint}
        </p>

        {/* Phase 3 — final headline + CTA */}
        <div
          ref={finalRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-end px-6 pb-[max(4rem,10svh)] text-center opacity-0"
        >
          <h2
            className="max-w-[14ch] text-[clamp(2.2rem,5.5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.02em]"
            style={{
              color: COLORS.offWhite,
              fontFamily: "var(--font-luxe-serif), Georgia, serif",
            }}
          >
            {finalHeadline}
          </h2>

          <p
            className="mt-4 max-w-[34ch] rounded-full border border-white/10 bg-black/40 px-5 py-2.5 text-[0.9rem] leading-relaxed backdrop-blur-lg"
            style={{
              color: "rgba(245,245,247,0.82)",
              fontFamily: "var(--font-luxe-sans), system-ui, sans-serif",
            }}
          >
            {finalSubtitle}
          </p>

          <a
            href={ctaHref}
            className="group relative mt-8 inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border px-9 text-[0.72rem] font-semibold tracking-[0.22em] uppercase transition-[box-shadow,transform] duration-300 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{
              color: COLORS.obsidian,
              borderColor: "rgba(212,175,55,0.65)",
              background:
                "linear-gradient(135deg, #E8C96A 0%, #D4AF37 45%, #B8922A 100%)",
              boxShadow:
                "0 0 0 1px rgba(212,175,55,0.25), 0 0 28px rgba(212,175,55,0.35)",
              fontFamily: "var(--font-luxe-sans), system-ui, sans-serif",
              outlineColor: COLORS.gold,
            }}
          >
            <span
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.28), transparent 55%)",
              }}
              aria-hidden
            />
            {ctaLabel}
          </a>
        </div>

        {!videoReady && !reduceMotion ? (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center"
            style={{ backgroundColor: COLORS.obsidian }}
            aria-hidden
          >
            <span className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
              <span
                className="block h-full w-1/2 animate-pulse"
                style={{ backgroundColor: COLORS.gold }}
              />
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
