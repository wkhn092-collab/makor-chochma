import { HeroSection } from "@/components/sections/HeroSection";
import { LuxeExperience } from "@/components/sections/LuxeExperience";
import { LuxeScissors } from "@/components/sections/LuxeScissors";

/**
 * LUXE: scrub hero + flying scissors → mosaic → menu → craft → book.
 * Visit /demo/macro-services
 */
export default function MacroServicesDemoPage() {
  return (
    <div className="luxe-page bg-[#0c1626]" id="top">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;800&family=Heebo:wght@400;500;600;700;800&family=Instrument+Serif&family=Frank+Ruhl+Libre:wght@400;700&display=swap"
      />
      <LuxeScissors />
      <div dir="ltr" lang="en">
        <HeroSection
          videoSrc="/videos/luxe-barber-hero.mp4"
          brandTitle="LUXE BARBER"
          finalHeadline="ONE CHAIR. 45 MINUTES."
          finalSubtitle="Japanese steel. Hot towels. Your name on the door."
          ctaLabel="Book on WhatsApp"
          ctaHref="https://wa.me/972500000000?text=Book%20Luxe"
          scrollHint="Scroll — scissors follow"
        />
      </div>
      <LuxeExperience />
    </div>
  );
}
