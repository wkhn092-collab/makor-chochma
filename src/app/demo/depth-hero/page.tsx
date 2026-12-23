import { Inter } from "next/font/google";
import { DepthHero } from "@/components/sections/DepthHero";

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-depth-inter",
  display: "swap",
  preload: true,
});

/**
 * Isolated “text behind object” depth-hero preview (video / word / PNG mask).
 * Visit /demo/depth-hero
 */
export default function DepthHeroDemoPage() {
  return (
    <div className={inter.variable} style={{ background: "#1a2235" }}>
      <DepthHero />

      <section
        id="after-hero"
        className="flex min-h-[70vh] items-center justify-center px-6 text-center"
        style={{ color: "rgba(255,255,255,0.7)" }}
      >
        <p
          className="max-w-md text-sm leading-relaxed"
          style={{
            fontFamily:
              'var(--font-depth-inter), Inter, "Helvetica Neue", Arial, sans-serif',
          }}
        >
          End of hero — scroll back up to confirm the word sits cleanly behind
          the mountain cutout (no double peak) while the stage eases in.
        </p>
      </section>
    </div>
  );
}
