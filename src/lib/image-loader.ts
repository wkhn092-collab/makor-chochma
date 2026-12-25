import type { ImageLoaderProps } from "next/image";
import manifest from "./image-manifest.json";

type Entry = { b: string; w: number[] };
const MAP = manifest as Record<string, Entry>;

/**
 * Serves pre-rendered WebP variants from `public/_img/` (see
 * `scripts/build-images.mjs`). Unknown/remote sources pass through untouched.
 */
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  const entry = MAP[src];
  if (!entry) return src;
  const w = entry.w.find((x) => x >= width) ?? entry.w[entry.w.length - 1];
  return `${entry.b}-${w}.webp`;
}
