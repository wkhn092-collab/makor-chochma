import { ScrollVideoHero } from "@/components/sections/ScrollVideoHero";

/**
 * Isolated preview for the scroll-scrubbed video hero.
 * Visit /demo/scroll-video-hero
 */
export default function ScrollVideoHeroDemoPage() {
  return (
    <main className="bg-[#0a0a0b]">
      <ScrollVideoHero />
      <section className="flex min-h-[70vh] items-center justify-center px-6 text-center text-white/70">
        <p className="max-w-md text-sm tracking-wide">
          End of pin — desktop uses 16:9 H.264; mobile uses a 9:16 center crop.
        </p>
      </section>
    </main>
  );
}
