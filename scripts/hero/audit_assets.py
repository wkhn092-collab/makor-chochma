"""STEP 0 audit for /images/hero assets."""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image

HERO = Path(__file__).resolve().parents[2] / "public" / "images" / "hero"
FILES = ["plate.jpg", "villa.png", "windows.jpg", "branch.png", "key.png"]


def main() -> None:
    rows = []
    print(
        f"{'file':14} {'bytes':>10} {'mode':6} {'WxH':12} "
        f"{'realA':6} {'aMin':>5} {'light%':>8} {'luma>30%':>9}"
    )
    print("-" * 80)
    for name in FILES:
        p = HERO / name
        if not p.exists():
            print(f"{name:14} MISSING")
            continue
        im = Image.open(p)
        arr = np.array(im)
        mode = im.mode
        w, h = im.size
        real_a = False
        amin: int | str = "-"
        if arr.ndim == 3 and arr.shape[2] == 4:
            a = arr[:, :, 3]
            amin = int(a.min())
            real_a = amin < 250
        if arr.ndim == 3:
            rgb = arr[:, :, :3].astype(np.int16)
            mx = rgb.max(axis=2)
            mn = rgb.min(axis=2)
            luma = (
                0.2126 * rgb[:, :, 0]
                + 0.7152 * rgb[:, :, 1]
                + 0.0722 * rgb[:, :, 2]
            )
            light = ((mx - mn) <= 8) & (luma >= 150)
            light_pct = float(100.0 * light.mean())
            luma30 = float(100.0 * (luma > 30).mean()) if name == "windows.jpg" else None
        else:
            light_pct = 0.0
            luma30 = None
        size = p.stat().st_size
        luma_s = f"{luma30:8.2f}%" if luma30 is not None else ""
        print(
            f"{name:14} {size:10d} {mode:6} {w}x{h:<6} "
            f"{str(real_a):6} {str(amin):>5} {light_pct:7.2f}%{luma_s}"
        )
        rows.append((name, light_pct, luma30, real_a, amin))


if __name__ == "__main__":
    main()
