"use client";

import { useEffect, useRef, useState } from "react";
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  useGSAP,
} from "@/motion/gsap";

const MQ_MOBILE = "(max-width: 767px)";
/** Progress at which the CTA overlay begins fading in. */
const CTA_REVEAL_FROM = 0.82;

export type ScrollVideoHeroProps = {
  /** Landscape / 16:9 source (desktop). */
  srcDesktop?: string;
  /** Portrait / 9:16 source (mobile). Falls back to `srcDesktop` when omitted. */
  srcMobile?: string;
  eyebrow?: string;
  headline?: string;
  subhead?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Extra scroll distance while pinned (e.g. `"200%"`). Visual height stays 100vh. */
  pinDistance?: string;
  className?: string;
};

/**
 * Ultra-premium scroll-scrubbed video hero.
 * Pins at 100vh, drives an HTML5 video frame-by-frame via ScrollTrigger + rAF,
 * and fades in a CTA near the final frames.
 */
export function ScrollVideoHero({
  srcDesktop = "/videos/hero-scroll-desktop.mp4",
  srcMobile = "/videos/hero-scroll-mobile.mp4",
  eyebrow = "Private Training · By Invitation",
  headline = "Discipline. Craft. Presence.",
  subhead = "A members-only studio where performance meets quiet luxury.",
  ctaLabel = "Join the Elite",
  ctaHref = "#join",
  pinDistance = "200%",
  className = "",
}: ScrollVideoHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  /** 0–1 scroll progress written by ScrollTrigger; consumed by the rAF seek loop. */
  const progressRef = useRef(0);
  const rafRef = useRef(0);
  const reduceMotion = prefersReducedMotion();

  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const activeSrc = isMobile ? (srcMobile ?? srcDesktop) : srcDesktop;

  useEffect(() => {
    const mq = window.matchMedia(MQ_MOBILE);
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* Persistent rAF loop — ScrollTrigger only writes progress; this applies frames. */
  useEffect(() => {
    if (reduceMotion) return;

    let alive = true;

    const tick = () => {
      if (!alive) return;
      const video = videoRef.current;
      if (video && video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const next = Math.min(
          Math.max(progressRef.current, 0) * video.duration,
          video.duration - 0.05,
        );
        if (Math.abs(video.currentTime - next) >= 0.04 && !video.seeking) {
          try {
            video.currentTime = next;
          } catch {
            /* Seeking can throw while the decoder is still settling. */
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
  }, [reduceMotion, activeSrc]);

  useGSAP(
    () => {
      const root = rootRef.current;
      const video = videoRef.current;
      const overlay = overlayRef.current;
      const cta = ctaRef.current;
      if (!root || !video || !overlay || !cta) return;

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

      gsap.set([overlay, cta], { autoAlpha: 0, y: 28 });

      if (reduceMotion) {
        gsap.set([overlay, cta], { autoAlpha: 1, y: 0 });
        return () => video.removeEventListener("loadedmetadata", syncMeta);
      }

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${pinDistance}`,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;

          const t = gsap.utils.mapRange(CTA_REVEAL_FROM, 1, 0, 1, self.progress);
          const reveal = gsap.utils.clamp(0, 1, t);
          gsap.set(overlay, {
            autoAlpha: reveal,
            y: (1 - reveal) * 28,
          });
          gsap.set(cta, {
            autoAlpha: reveal,
            y: (1 - reveal) * 18,
          });
        },
      });

      return () => {
        video.removeEventListener("loadedmetadata", syncMeta);
        st.kill();
      };
    },
    {
      scope: rootRef,
      dependencies: [activeSrc, pinDistance, reduceMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={rootRef}
      className={`svh relative isolate h-[100svh] w-full overflow-hidden text-white ${className}`}
      style={{ backgroundColor: "#0a0a0b" }}
      aria-label="Scroll-driven cinematic hero"
    >
      <video
        key={activeSrc}
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={activeSrc}
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        onContextMenu={(e) => e.preventDefault()}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/80 via-black/35 to-transparent"
        aria-hidden
      />

      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-end px-6 pb-[max(3.5rem,8svh)] pt-24 text-center opacity-0 sm:px-10"
      >
        {eyebrow ? (
          <p className="mb-3 text-[0.7rem] font-medium tracking-[0.28em] text-white/70 uppercase">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="font-display max-w-[18ch] text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.02em] text-white">
          {headline}
        </h1>

        {subhead ? (
          <p className="mt-4 max-w-[36ch] text-[0.95rem] leading-relaxed text-white/75 sm:text-base">
            {subhead}
          </p>
        ) : null}

        <a
          ref={ctaRef}
          href={ctaHref}
          className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/80 bg-white px-8 text-[0.72rem] font-semibold tracking-[0.22em] text-[#0a0a0b] uppercase opacity-0 transition-[background-color,color,border-color] duration-300 hover:border-white hover:bg-transparent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {ctaLabel}
        </a>
      </div>

      {!videoReady && !reduceMotion ? (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#0a0a0b]"
          aria-hidden
        >
          <span className="h-1.5 w-24 overflow-hidden rounded-full bg-white/15">
            <span className="block h-full w-1/2 animate-pulse bg-white/50" />
          </span>
        </div>
      ) : null}
    </section>
  );
}
