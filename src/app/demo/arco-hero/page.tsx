import { ArcoHero } from "@/components/sections/ArcoHero";

/**
 * Isolated ARCO layered-parallax hero preview.
 * Visit /demo/arco-hero
 */
export default function ArcoHeroDemoPage() {
  return (
    <div style={{ background: "#14100C" }}>
      {/* Spec: one Google Fonts link — Manrope 800 required for the word */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;800&family=Heebo:wght@400;500;800&family=Instrument+Serif&family=Frank+Ruhl+Libre:wght@400&display=swap"
      />
      <ArcoHero />
      <section
        id="viewing"
        className="flex min-h-[70vh] items-center justify-center px-6 text-center"
        style={{ color: "rgba(246,238,224,0.66)" }}
      >
        <p
          className="max-w-md text-sm"
          style={{ fontFamily: "Manrope, Heebo, system-ui, sans-serif" }}
        >
          End of hero — scroll back up to re-check the word etched in the glass.
          Sample content only.
        </p>
      </section>
      <section id="brochure" className="h-px" aria-hidden="true" />
    </div>
  );
}
