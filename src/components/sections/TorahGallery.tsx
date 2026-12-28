"use client";

import Image from "next/image";
import { useRef } from "react";
import { TORAH_GALLERY } from "@/content/torah-gallery";

type Props = { locale: "he" | "en" };

const TEXT = {
  he: {
    title: "ספרי תורה שכתבתי",
    lead: "זכיתי, ב״ה, לכתוב ולמסור ספרי תורה מהודרים. לפניכם כמה מהם.",
    prev: "הקודם",
    next: "הבא",
    swipe: "החליקו לצפייה בתמונות נוספות",
  },
  en: {
    title: "Sifrei Torah I have written",
    lead: "Thank G-d, I merited to write and deliver mehudar Sifrei Torah. Here are some of them.",
    prev: "Previous",
    next: "Next",
    swipe: "Swipe for more photos",
  },
} as const;

export function TorahGallery({ locale }: Props) {
  const t = TEXT[locale];
  const isRtl = locale === "he";
  const scrollerRef = useRef<HTMLDivElement>(null);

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
        {TORAH_GALLERY.map((p) => (
          <figure
            key={p.id}
            data-carousel-card
            className="w-[min(70vw,200px)] shrink-0 snap-start sm:w-[200px] md:w-[240px]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-md)] bg-ink/5 shadow-contact">
              <Image
                src={p.src}
                alt={locale === "he" ? p.altHe : p.altEn}
                fill
                sizes="(max-width: 640px) 70vw, 240px"
                className={p.fit === "contain" ? "object-contain" : "object-cover"}
                style={{ objectPosition: p.focus ?? "50% 50%" }}
              />
            </div>
            <figcaption className="font-display mt-2.5 text-sm font-bold leading-snug text-ink md:text-base">
              {locale === "he" ? p.captionHe : p.captionEn}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs text-bronze sm:hidden">{t.swipe}</p>
    </div>
  );
}
