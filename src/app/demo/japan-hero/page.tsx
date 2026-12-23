import { Inter } from "next/font/google";
import { JapanHero } from "@/components/sections/JapanHero";

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-japan-inter",
  display: "swap",
  preload: true,
});

/**
 * Isolated Japan depth-hero preview (bg / word / fg layering).
 * Visit /demo/japan-hero
 */
export default function JapanHeroDemoPage() {
  return (
    <div className={inter.variable} style={{ background: "#2B3550" }}>
      <JapanHero locale="he" />
      <section
        id="after-hero"
        className="flex min-h-[70vh] items-center justify-center px-6 text-center"
        style={{ color: "rgba(255,255,255,0.7)" }}
      >
        <p
          className="max-w-md text-sm"
          style={{
            fontFamily:
              'var(--font-japan-inter), Inter, "Helvetica Neue", Arial, sans-serif',
          }}
        >
          סוף ההירו — גללו חזרה למעלה כדי לבדוק שהמילה יושבת מאחורי ההר.
        </p>
      </section>
    </div>
  );
}
