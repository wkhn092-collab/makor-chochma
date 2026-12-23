import {
  Cormorant_Garamond,
  Frank_Ruhl_Libre,
  Manrope,
} from "next/font/google";
import { SolisHero } from "@/components/sections/SolisHero";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-solis-display",
  display: "swap",
  preload: true,
});

const hebrew = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500"],
  variable: "--font-solis-hebrew",
  display: "swap",
});

const ui = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-solis-ui",
  display: "swap",
});

/**
 * Isolated Solis layered-parallax hero preview.
 * Visit /demo/solis-hero
 */
export default function SolisHeroDemoPage() {
  return (
    <div
      className={`${display.variable} ${hebrew.variable} ${ui.variable}`}
      style={{ background: "#070D14" }}
    >
      {/* Spec: one Google Fonts link incl. italic axis */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500&family=Cormorant+Garamond:ital,wght@0,500;1,400&family=Frank+Ruhl+Libre:wght@500&family=Manrope:wght@400;500;600&family=Playfair+Display:wght@500&display=swap"
      />
      {/* Force next/font to emit the italic 400 face */}
      <span
        aria-hidden
        className={display.className}
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          overflow: "hidden",
          fontStyle: "italic",
          fontWeight: 400,
        }}
      >
        preload
      </span>
      <SolisHero />
      <section
        id="viewing"
        className="flex min-h-[70vh] items-center justify-center px-6 text-center"
        style={{ color: "rgba(240,230,211,0.68)" }}
      >
        <p className="max-w-md text-sm" style={{ fontFamily: "var(--font-solis-ui)" }}>
          End of hero — scroll back up to re-check the word sinking behind the
          villa. Sample content only.
        </p>
      </section>
    </div>
  );
}
