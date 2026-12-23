import { Playfair_Display, Outfit } from "next/font/google";
import { SereneHero } from "@/components/sections/SereneHero";

const sereneSerif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-serene-serif",
  display: "swap",
  preload: true,
});

const sereneSans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serene-sans",
  display: "swap",
  preload: true,
});

/**
 * Isolated Villa Retreat / Serene hero preview.
 * Visit /demo/serene-hero
 */
export default function SereneHeroDemoPage() {
  return (
    <main
      className={`${sereneSerif.variable} ${sereneSans.variable} bg-black`}
      dir="ltr"
      lang="en"
    >
      <SereneHero />

      <section
        id="reserve"
        className="flex min-h-[80vh] items-center justify-center px-6 text-center"
        style={{ backgroundColor: "#050505" }}
      >
        <div className="max-w-md">
          <p
            className="mb-3 text-[0.65rem] tracking-[0.35em] text-white/45 uppercase"
            style={{ fontFamily: "var(--font-serene-sans)" }}
          >
            After the breath
          </p>
          <p
            className="text-sm leading-relaxed text-white/65"
            style={{ fontFamily: "var(--font-serene-sans)" }}
          >
            End of hero — scroll back up to feel the headline lift and dissolve
            against the villa archway.
          </p>
        </div>
      </section>
    </main>
  );
}
