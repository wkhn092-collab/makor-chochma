import Image from "next/image";
import type { Copy } from "@/content/copy";
import { SITE_IMAGES } from "@/content/images";
import { InkReveal } from "@/components/motion/InkReveal";
import { Reveal } from "@/motion/Reveal";
import { TorahGallery } from "@/components/sections/TorahGallery";
import { TorahVideos } from "@/components/sections/TorahVideos";

type Props = { copy: Copy };

type PortfolioVisual = {
  src: string;
  altHe: string;
  altEn: string;
  real: boolean;
  /** White-bg product still — shown whole on white */
  product: boolean;
  /** Second photo — card shows two portraits side by side */
  pairSrc?: string;
  pairFocus?: string;
  pairAltHe?: string;
  pairAltEn?: string;
  /** Photo well ratio. Wide klaf shots use their own ratio so the strip fills the card. */
  aspect?: string;
};

const byId = (id: string) => SITE_IMAGES.portfolio.find((p) => p.id === id);

const PORTFOLIO_VISUAL: Record<string, PortfolioVisual | undefined> = {
  "sifrei-torah": byId("sifrei-torah") && { ...byId("sifrei-torah")!, product: false },
  tefillin: byId("tefillin") && { ...byId("tefillin")!, product: true },
  mezuzot: byId("mezuzot") && { ...byId("mezuzot")!, product: true },
  megillot: byId("megillot") && {
    ...byId("megillot")!,
    src: "/images/megillah-klaf.jpg",
    pairSrc: undefined,
    altHe: "קלף פתוח של מגילת אסתר בכתיבת יד, מעבודות הרב יגאל עמרני",
    altEn: "An open handwritten Megillat Esther klaf by Rabbi Yigal Amarani",
    product: true,
    aspect: "1600 / 661",
  },
  pitum: { ...SITE_IMAGES.ketoret, product: true, aspect: "1600 / 584" },
};

/**
 * Lawyer-inspired portfolio doors — ivory stage, compact dark cards with photo tops.
 * No full-bleed void slab / 100svh horizontal gallery.
 */
export function Portfolio({ copy }: Props) {
  return (
    <section id="portfolio" className="bg-parchment px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl md:ms-auto md:text-end">
          <InkReveal
            as="h2"
            className="font-display text-[clamp(1.5rem,3.5vw,2.35rem)] font-bold text-ink"
          >
            {copy.portfolio.h2}
          </InkReveal>
          <Reveal delay={0.06} y={16}>
            <p className="mt-3 text-sm text-ink/60 md:text-base">{copy.portfolio.lead}</p>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {copy.portfolio.items.map((item, i) => {
            const visual = PORTFOLIO_VISUAL[item.id];
            const alt =
              copy.locale === "he"
                ? (visual?.altHe ?? item.title)
                : (visual?.altEn ?? item.title);

            return (
              <Reveal key={item.id} delay={0.05 * i} y={20} as="li">
                <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] bg-surface ring-1 ring-ink/10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:ring-gold/40">
                  <div
                    className={`relative overflow-hidden${
                      visual?.aspect ? "" : " aspect-[4/3]"
                    }${visual?.product ? " bg-white" : ""}`}
                    style={visual?.aspect ? { aspectRatio: visual.aspect } : undefined}
                  >
                    {visual?.pairSrc ? (
                      <div
                        className={`absolute inset-0 grid gap-px transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                          visual.product
                            ? "grid-cols-2 bg-white"
                            : "grid-cols-[55fr_45fr] bg-parchment"
                        }`}
                      >
                        {[visual.src, visual.pairSrc].map((src, k) => (
                          <div key={src} className="relative overflow-hidden">
                            <Image
                              src={src}
                              alt={
                                k === 0
                                  ? alt
                                  : copy.locale === "he"
                                    ? (visual.pairAltHe ?? "")
                                    : (visual.pairAltEn ?? "")
                              }
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 10vw"
                              className={visual.product ? "object-contain" : "object-cover"}
                              style={k === 1 && visual.pairFocus ? { objectPosition: visual.pairFocus } : undefined}
                            />
                          </div>
                        ))}
                      </div>
                    ) : visual ? (
                      <Image
                        src={visual.src}
                        alt={alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className={`${
                          visual.product ? "object-contain" : "object-cover"
                        } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                      />
                    ) : null}
                    {visual && !visual.real ? (
                      <span className="absolute bottom-2 start-2 rounded-sm bg-parchment/90 px-1.5 py-0.5 text-tag text-bronze backdrop-blur-sm">
                        {copy.hero.simulation}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col border-t border-ink/8 bg-gradient-to-b from-white to-parchment px-4 py-4 md:px-5 md:py-5">
                    <span className="text-caption font-semibold tracking-[0.18em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-2 text-lg font-bold leading-snug text-ink md:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                      {item.blurb}
                    </p>
                    <a
                      href="#lead"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#a8883f] transition-colors hover:text-ink"
                    >
                      {copy.craft.cta}
                      <span aria-hidden className="translate-y-px rtl:inline-block">
                        ←
                      </span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <TorahGallery locale={copy.locale} />
        <TorahVideos locale={copy.locale} />
      </div>
    </section>
  );
}
