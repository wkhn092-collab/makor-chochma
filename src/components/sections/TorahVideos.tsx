"use client";

import { useRef, useState } from "react";
import { CdnVideo } from "@/components/ui/CdnVideo";
import { TORAH_VIDEOS } from "@/content/torah-videos";

type Props = { locale: "he" | "en" };

const TEXT = {
  he: {
    title: "מלאכת הקודש מקרוב",
    lead: "מתפירת היריעות ועד הכנסת הספר לתיק, כפי שהדברים נעשים אצלי.",
    play: "נגן סרטון",
    prev: "הקודם",
    next: "הבא",
    swipe: "החליקו לצפייה בסרטונים נוספים",
  },
  en: {
    title: "Sacred craft, up close",
    lead: "From sewing the sheets to placing the Sefer in its case, as it is done here.",
    play: "Play video",
    prev: "Previous",
    next: "Next",
    swipe: "Swipe for more videos",
  },
} as const;

/** Click-to-play clip row — no MP4 bytes until play; posters from Cloudinary. */
export function TorahVideos({ locale }: Props) {
  const t = TEXT[locale];
  const isRtl = locale === "he";
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  function scrollByCard(dir: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-carousel-card]");
    const amount = (card?.offsetWidth ?? 220) + 16;
    el.scrollBy({ left: isRtl ? -dir * amount : dir * amount, behavior: "smooth" });
  }

  return (
    <div className="mt-14 md:mt-16">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="font-display text-lg font-bold text-ink md:text-xl">{t.title}</h3>
          <p className="mt-1.5 text-sm text-ink/60">{t.lead}</p>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone bg-surface text-ink shadow-contact transition-colors hover:border-accent"
            aria-label={t.prev}
          >
            {isRtl ? "→" : "←"}
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone bg-surface text-ink shadow-contact transition-colors hover:border-accent"
            aria-label={t.next}
          >
            {isRtl ? "←" : "→"}
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="relative z-0 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:gap-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        role="region"
        aria-label={t.title}
      >
        {TORAH_VIDEOS.map((v) => {
          const title = locale === "he" ? v.titleHe : v.titleEn;
          const active = playingId === v.id;
          return (
            <div
              key={v.id}
              data-carousel-card
              className={`w-[min(70vw,200px)] shrink-0 snap-start sm:w-[200px] md:w-[240px] ${
                active ? "z-30" : "z-0"
              }`}
            >
              <CdnVideo
                src={v.src}
                title={title}
                duration={v.duration}
                playLabel={t.play}
                size="sm"
                active={active}
                onPlayRequest={() => setPlayingId(v.id)}
              />
              <p className="font-display mt-2.5 text-sm font-bold leading-snug text-ink md:text-base">
                {title}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-bronze sm:hidden">{t.swipe}</p>
    </div>
  );
}
