"use client";

import Image from "next/image";
import type { Copy } from "@/content/copy";
import { INTERESTS, type InterestId } from "@/content/site";
import { SITE_IMAGES } from "@/content/images";
import { useLeadUi } from "@/store/lead-ui";
import { Reveal } from "@/motion/Reveal";
import { InkReveal } from "@/components/motion/InkReveal";
import clsx from "clsx";

type Props = { copy: Copy };

const SERVICE_VISUAL: Partial<Record<InterestId, string>> = {
  tefillin: SITE_IMAGES.portfolio[0]!.src,
  mezuzot: SITE_IMAGES.portfolio[1]!.src,
  /** Open klaf, shown whole — the tall case reads as a thin strip in this row */
  megillot: SITE_IMAGES.portfolio[2]!.pairSrc!,
  "sefer-torah": SITE_IMAGES.portfolio[3]!.src,
  pitum: SITE_IMAGES.ketoret.src,
};

/** Wide klafs: landscape well matched to the photo so the row shows the whole sheet */
const WIDE_VISUAL: Partial<Record<InterestId, string>> = {
  megillot: "1600 / 661",
  pitum: "1600 / 584",
};

/**
 * Atelier menu — selectable rows with craft photos.
 * Not a generic card grid.
 */
export function Services({ copy }: Props) {
  const interest = useLeadUi((s) => s.interest);
  const setInterest = useLeadUi((s) => s.setInterest);
  const items = INTERESTS.filter((i) => i.id !== "general");

  return (
    <section id="services" className="border-y border-stone/70 bg-parchment py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="text-caption font-semibold tracking-[0.22em] text-gold uppercase">
            {copy.locale === "he" ? "מכון סת״ם באלעד" : "Stam institute in Elad"}
          </p>
          <InkReveal
            as="h2"
            className="font-display mt-3 text-[clamp(1.65rem,3.6vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink"
          >
            {copy.services.h2}
          </InkReveal>
          <Reveal delay={0.06} y={16}>
            <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lead">
              {copy.services.lead}
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 border-t border-ink/10">
          {items.map((item, idx) => {
            const selected = interest === item.id;
            const title = copy.locale === "he" ? item.he : item.en;
            const blurb = copy.locale === "he" ? item.blurbHe : item.blurbEn;
            const cta = copy.locale === "he" ? item.ctaHe : item.ctaEn;
            const src = SERVICE_VISUAL[item.id];
            const wideAspect = WIDE_VISUAL[item.id];
            const n = String(idx + 1).padStart(2, "0");

            return (
              <Reveal key={item.id} delay={0.05 * idx} y={20} as="li">
                <button
                  type="button"
                  onClick={() => {
                    setInterest(item.id);
                    document.getElementById("lead")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  aria-pressed={selected}
                  className={clsx(
                    "group grid w-full items-center gap-3 border-b border-ink/10 py-4 text-start transition-colors duration-300 touch-manipulation sm:gap-6 sm:py-6 md:gap-8",
                    wideAspect
                      ? "grid-cols-[auto_7.25rem_1fr] sm:grid-cols-[auto_11rem_1fr_auto]"
                      : "grid-cols-[auto_3.25rem_1fr] sm:grid-cols-[auto_5.5rem_1fr_auto]",
                    selected ? "bg-ink/[0.03]" : "hover:bg-ink/[0.02]",
                  )}
                >
                  <span
                    className={clsx(
                      "font-display text-sm font-semibold tracking-[0.12em] tabular-nums transition-colors",
                      selected ? "text-gold" : "text-bronze/70 group-hover:text-gold",
                    )}
                  >
                    {n}
                  </span>

                  <span
                    className={clsx(
                      "relative overflow-hidden rounded-sm",
                      wideAspect ? "w-full" : "aspect-[4/5] w-[3.25rem] sm:w-[5.5rem]",
                      (item.id === "tefillin" ||
                        item.id === "mezuzot" ||
                        item.id === "megillot" ||
                        item.id === "pitum") &&
                        "bg-white",
                    )}
                    style={wideAspect ? { aspectRatio: wideAspect } : undefined}
                  >
                    {src ? (
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes={wideAspect ? "(max-width: 640px) 116px, 176px" : "(max-width: 640px) 52px, 88px"}
                        className={clsx(
                          "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          item.id === "tefillin" ||
                            item.id === "mezuzot" ||
                            item.id === "megillot" ||
                            item.id === "pitum"
                            ? "object-contain"
                            : "object-cover",
                          selected ? "scale-105" : "group-hover:scale-105",
                        )}
                      />
                    ) : null}
                    <span
                      aria-hidden
                      className={clsx(
                        "absolute inset-0 transition-colors",
                        selected ? "bg-ink/10" : "bg-ink/0 group-hover:bg-ink/5",
                      )}
                    />
                  </span>

                  <span className="min-w-0 sm:contents">
                    <span className="min-w-0 sm:block">
                      <span className="font-display text-[clamp(1.15rem,2.4vw,1.65rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
                        {title}
                      </span>
                      <span className="mt-1 block max-w-xl text-[0.875rem] leading-relaxed text-ink/65 sm:mt-1.5 md:text-[0.95rem]">
                        {blurb}
                      </span>
                      <span
                        className={clsx(
                          "mt-2 block text-sm font-semibold tracking-wide transition-colors sm:hidden",
                          selected ? "text-gold" : "text-ink/45",
                        )}
                      >
                        {selected ? copy.services.selected : cta}
                        <span aria-hidden className="ms-1.5 inline-block rtl:rotate-180">
                          →
                        </span>
                      </span>
                    </span>
                    <span
                      className={clsx(
                        "hidden text-sm font-semibold tracking-wide transition-colors sm:block sm:justify-self-end",
                        selected ? "text-gold" : "text-ink/45 group-hover:text-ink",
                      )}
                    >
                      {selected ? copy.services.selected : cta}
                      <span
                        aria-hidden
                        className="ms-1.5 inline-block transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-bronze">{copy.services.hint}</p>
      </div>
    </section>
  );
}
