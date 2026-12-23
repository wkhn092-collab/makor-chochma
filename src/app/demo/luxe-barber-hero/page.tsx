import { Cormorant_Garamond, Outfit } from "next/font/google";
import { HeroSection } from "@/components/sections/HeroSection";

const luxeSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-luxe-serif",
  display: "swap",
  preload: true,
});

const luxeSans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-luxe-sans",
  display: "swap",
  preload: true,
});

/**
 * Isolated preview for the Luxe Barber scroll-scrubbed hero.
 * Visit /demo/luxe-barber-hero
 */
export default function LuxeBarberHeroDemoPage() {
  return (
    <main
      className={`${luxeSerif.variable} ${luxeSans.variable} bg-[#0A0A0A]`}
      dir="ltr"
      lang="en"
    >
      <HeroSection />

      <section
        id="book"
        className="flex min-h-screen items-center justify-center px-6 text-center"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <div className="max-w-lg">
          <p
            className="mb-3 text-[0.7rem] tracking-[0.35em] uppercase"
            style={{
              color: "#D4AF37",
              fontFamily: "var(--font-luxe-sans), system-ui, sans-serif",
            }}
          >
            Next section
          </p>
          <h2
            className="text-3xl font-semibold tracking-tight text-[#F5F5F7] md:text-4xl"
            style={{ fontFamily: "var(--font-luxe-serif), Georgia, serif" }}
          >
            The Atelier Continues
          </h2>
          <p
            className="mt-4 text-sm leading-relaxed text-white/55"
            style={{ fontFamily: "var(--font-luxe-sans), system-ui, sans-serif" }}
          >
            Placeholder — services, membership, or booking details would live
            here after the scrubbed hero unpins.
          </p>
        </div>
      </section>

      <section
        className="flex min-h-screen items-center justify-center border-t border-white/5 px-6 text-center"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <div className="max-w-lg">
          <p
            className="mb-3 text-[0.7rem] tracking-[0.35em] uppercase"
            style={{
              color: "#D4AF37",
              fontFamily: "var(--font-luxe-sans), system-ui, sans-serif",
            }}
          >
            Footer zone
          </p>
          <h2
            className="text-3xl font-semibold tracking-tight text-[#F5F5F7] md:text-4xl"
            style={{ fontFamily: "var(--font-luxe-serif), Georgia, serif" }}
          >
            Quiet Luxury. Lasting Craft.
          </h2>
          <p
            className="mt-4 text-sm leading-relaxed text-white/55"
            style={{ fontFamily: "var(--font-luxe-sans), system-ui, sans-serif" }}
          >
            Second placeholder section so scroll momentum past the 350vh track
            feels continuous.
          </p>
        </div>
      </section>
    </main>
  );
}
