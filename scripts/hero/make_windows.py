"""Build windows.jpg from fixed villa.png — lit glass on pure black."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[2]
HERO = ROOT / "public" / "images" / "hero"


def luma(rgb: np.ndarray) -> np.ndarray:
    r, g, b = rgb[..., 0].astype(np.float32), rgb[..., 1].astype(np.float32), rgb[..., 2].astype(np.float32)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def main() -> int:
    villa_path = HERO / "villa.png"
    if not villa_path.exists():
        print("FAIL: villa.png missing — run fix_alpha.py first")
        return 1
    villa = np.array(Image.open(villa_path).convert("RGBA"))
    rgb = villa[:, :, :3].astype(np.uint8)
    alpha = villa[:, :, 3]
    r = rgb[:, :, 0].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    y = luma(rgb)

    lit = (alpha > 200) & (r >= 140) & ((r - b) >= 35) & (y >= 110)
    lit = ndimage.binary_closing(lit, structure=np.ones((3, 3)))

    out = np.zeros_like(rgb)
    out[lit] = rgb[lit]

    # soft glow: 24px blur of lit pixels at 35% strength, screen-merged, clipped to dilated alpha
    lit_rgb = np.zeros_like(rgb, dtype=np.uint8)
    lit_rgb[lit] = rgb[lit]
    glow = np.array(
        Image.fromarray(lit_rgb).filter(ImageFilter.GaussianBlur(radius=24)),
        dtype=np.float32,
    )
    base = out.astype(np.float32)
    # screen merge at 35%: 1 - (1-a)*(1-0.35*g/255)
    g = glow / 255.0
    a = base / 255.0
    screen = 1.0 - (1.0 - a) * (1.0 - 0.35 * g)
    merged = (screen * 255.0).clip(0, 255)

    dil = ndimage.binary_dilation(alpha > 128, iterations=6)
    final = np.zeros_like(rgb, dtype=np.uint8)
    final[dil] = merged[dil].astype(np.uint8)

    # assert corners and outside dilated alpha are pure black
    h, w = alpha.shape
    corners = [(0, 0), (0, w - 1), (h - 1, 0), (h - 1, w - 1)]
    for cy, cx in corners:
        if not np.array_equal(final[cy, cx], [0, 0, 0]):
            print(f"FAIL corner ({cy},{cx}) not black:", final[cy, cx])
            return 1
    if final[~dil].any():
        print("FAIL: non-black pixels outside dilated alpha")
        return 1

    yf = luma(final)
    pct = float((yf > 30).mean() * 100)
    print(f"windows lit%={float(lit.mean())*100:.2f} luma>30%={pct:.2f}")
    if pct >= 8.0:
        print(f"FAIL: luma>30 is {pct:.2f}% (>=8%)")
        return 1

    Image.fromarray(final).save(HERO / "windows.jpg", quality=92, optimize=True, subsampling=0)
    print("OK make_windows", final.shape[1], "x", final.shape[0])
    return 0


if __name__ == "__main__":
    sys.exit(main())
