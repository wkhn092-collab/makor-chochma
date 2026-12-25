/**
 * Pre-renders every local image referenced in `src/` to static WebP variants
 * in `public/_img/` + writes `src/lib/image-manifest.json` for the custom
 * next/image loader. No runtime image processing on the server.
 *
 * Widths mirror `images.deviceSizes` + `images.imageSizes` in next.config.ts.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative } from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");
const OUT = join(PUBLIC, "_img");
const MANIFEST = join(SRC, "lib", "image-manifest.json");

export const WIDTHS = [64, 128, 256, 384, 640, 828, 1080, 1440, 1920, 2560, 3840];
const QUALITY = 82;
const REF_RE = /["'`](\/[\w\-./]+\.(?:jpe?g|png|webp))["'`]/gi;

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(tsx?|jsx?|mjs)$/.test(entry.name)) out.push(p);
  }
  return out;
}

async function collectRefs() {
  const refs = new Set();
  for (const file of await walk(SRC)) {
    const text = await readFile(file, "utf8");
    for (const m of text.matchAll(REF_RE)) {
      if (existsSync(join(PUBLIC, m[1]))) refs.add(m[1]);
    }
  }
  return [...refs].sort();
}

async function main() {
  const started = Date.now();
  const refs = await collectRefs();
  const manifest = {};
  let written = 0;

  for (const ref of refs) {
    const input = await readFile(join(PUBLIC, ref));
    const hash = createHash("sha1").update(input).digest("hex").slice(0, 8);
    const meta = await sharp(input).metadata();
    const srcWidth = meta.width ?? WIDTHS[WIDTHS.length - 1];

    const widths = WIDTHS.filter((w) => w < srcWidth);
    widths.push(srcWidth);

    const base = `/_img${ref.slice(0, -extname(ref).length)}.${hash}`;
    for (const w of widths) {
      const file = join(PUBLIC, `${base}-${w}.webp`);
      if (existsSync(file)) continue;
      await mkdir(dirname(file), { recursive: true });
      await sharp(input)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5, smartSubsample: true })
        .toFile(file);
      written++;
    }
    manifest[ref] = { b: base, w: widths };
  }

  await writeFile(MANIFEST, `${JSON.stringify(manifest)}\n`);
  console.log(
    `[images] ${refs.length} sources, ${written} new variants -> ${relative(ROOT, OUT)} (${Date.now() - started} ms)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
