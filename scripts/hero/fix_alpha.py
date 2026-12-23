"""
Fix baked checkerboard mattes into real RGBA for villa/key/branch.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[2]
HERO = ROOT / "public" / "images" / "hero"
ASSETS = Path(
    r"C:\Users\user\.cursor\projects\c-Users-user-OneDrive-Desktop-stydy-makor-chochma\assets"
)
ORIG_VILLA = ASSETS / "image-91bfaffa-ad21-4741-a311-356e173ccca6.png"
ORIG_BRANCH = ASSETS / "image-3e1c4781-5dad-4b4a-861a-f4c64e5a987a.png"
ORIG_KEY = ASSETS / "image-4c5bac56-0be6-462f-a8bb-60c3dfb76e17.png"
ORIG_PLATE = ASSETS / "image-7bbbec06-b622-4fc2-a1d1-4579e101a900.png"


def luma(rgb: np.ndarray) -> np.ndarray:
    rgb = rgb.astype(np.float32)
    return 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]


def is_neutral(rgb: np.ndarray, sat: int = 12) -> np.ndarray:
    return (rgb.max(axis=2) - rgb.min(axis=2)) <= sat


def two_checker_tones(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    y = luma(rgb)
    mask = is_neutral(rgb, 14) & (y >= 170)
    if mask.sum() < 200:
        return (
            np.array([255, 255, 255], dtype=np.float32),
            np.array([204, 204, 204], dtype=np.float32),
        )
    samples = rgb[mask].astype(np.int16) // 4 * 4
    keys, counts = np.unique(
        samples[:, 0].astype(np.int32) * 1_000_000
        + samples[:, 1].astype(np.int32) * 1_000
        + samples[:, 2].astype(np.int32),
        return_counts=True,
    )
    tones: list[np.ndarray] = []
    for k in keys[np.argsort(-counts)]:
        tone = np.array(
            [k // 1_000_000, (k % 1_000_000) // 1_000, k % 1_000], dtype=np.float32
        )
        if all(np.linalg.norm(tone - t) > 14 for t in tones):
            tones.append(tone)
        if len(tones) == 2:
            break
    while len(tones) < 2:
        tones.append(np.array([204, 204, 204], dtype=np.float32))
    tones = sorted(tones, key=lambda t: float(t.mean()), reverse=True)
    return tones[0], tones[1]


def checker_pattern_mask(rgb: np.ndarray, t_hi: np.ndarray, t_lo: np.ndarray) -> np.ndarray:
    """Pixels that look like checker cells (near tones + local opposite neighbor)."""
    y = luma(rgb)
    neut = is_neutral(rgb, 16)
    d_hi = np.linalg.norm(rgb.astype(np.float32) - t_hi, axis=2)
    d_lo = np.linalg.norm(rgb.astype(np.float32) - t_lo, axis=2)
    near = (d_hi <= 18) | (d_lo <= 18) | ((y >= 185) & neut)

    # local alternation: at least one neighbor ~cell away has opposite tone
    h, w = y.shape
    cell = 8
    opp = np.zeros((h, w), dtype=bool)
    for dx, dy in ((cell, 0), (-cell, 0), (0, cell), (0, -cell)):
        ys = np.clip(np.arange(h) + dy, 0, h - 1)
        xs = np.clip(np.arange(w) + dx, 0, w - 1)
        # broadcast neighbor luma
        neigh = y[ys][:, xs] if False else np.roll(np.roll(y, -dy, axis=0), -dx, axis=1)
        # fix edges from roll wrap — zero wrap contribution near borders later
        opp |= np.abs(neigh - y) > 28

    # pure white is always matte in these assets
    white = y >= 248
    # solid concrete: near grey but NO opposite neighbor → not checker
    solid_grey = near & neut & (y < 248) & ~opp & (y >= 175) & (y <= 230)
    # checker = near tone AND (has opposite OR white OR very light AA)
    checker = neut & near & (opp | white | (y >= 235))
    # also mark AA between white/grey in sky: light neutral with opp
    checker |= neut & (y >= 190) & opp
    checker &= ~solid_grey
    return checker


def flood_from_border(seed: np.ndarray) -> np.ndarray:
    h, w = seed.shape
    border = np.zeros_like(seed, dtype=bool)
    border[0, :] = seed[0, :]
    border[-1, :] = seed[-1, :]
    border[:, 0] = seed[:, 0]
    border[:, -1] = seed[:, -1]
    # also seed any checker in top 8% (sky always matte)
    border[: max(1, h // 12), :] |= seed[: max(1, h // 12), :]
    structure = np.ones((3, 3), dtype=bool)
    filled = ndimage.binary_propagation(border, mask=seed, structure=structure)
    return filled


def feather_transparent(trans: np.ndarray, rgb: np.ndarray) -> np.ndarray:
    """Grow 1px, blur alpha, fill RGB from nearest opaque."""
    opaque = ~trans
    trans_g = ndimage.binary_dilation(trans, iterations=1)
    opaque2 = ~trans_g
    alpha = opaque2.astype(np.float32) * 255.0
    alpha = ndimage.gaussian_filter(alpha, sigma=0.8)
    alpha_u8 = np.clip(alpha, 0, 255).astype(np.uint8)

    _, indices = ndimage.distance_transform_edt(~opaque2, return_indices=True)
    iy, ix = indices
    out_rgb = rgb.copy()
    soft = alpha_u8 < 250
    out_rgb[soft] = rgb[iy[soft], ix[soft]]
    return np.dstack([out_rgb, alpha_u8])


def process_villa(src: Path, canvas: tuple[int, int]) -> tuple[np.ndarray, dict]:
    rgb = np.array(Image.open(src).convert("RGB"))
    t_hi, t_lo = two_checker_tones(rgb)
    seed = checker_pattern_mask(rgb, t_hi, t_lo)
    # keep large components of seed only as candidates, then flood
    labeled, n = ndimage.label(seed)
    min_size = max(1, int(rgb.shape[0] * rgb.shape[1] * 0.0005))
    seed2 = np.zeros_like(seed)
    for i in range(1, n + 1):
        comp = labeled == i
        if comp.sum() >= min_size:
            seed2 |= comp
    # also: any light-neutral in upper 50% that matches tones within 22 (glass sky)
    y = luma(rgb)
    neut = is_neutral(rgb, 14)
    upper = np.zeros_like(seed)
    upper[: rgb.shape[0] // 2, :] = True
    d_hi = np.linalg.norm(rgb.astype(np.float32) - t_hi, axis=2)
    d_lo = np.linalg.norm(rgb.astype(np.float32) - t_lo, axis=2)
    skyish = upper & neut & (y >= 190) & ((d_hi <= 22) | (d_lo <= 22) | (y >= 240))
    seed2 |= skyish

    trans = flood_from_border(seed2)
    # second pass: remaining skyish not yet transparent but connected via skyish mask
    trans |= flood_from_border(skyish | trans)

    # Restore light concrete roofs that sit next to real building structure,
    # without bringing back sea-side checkerboard in the lower-left.
    y = luma(rgb)
    neut = is_neutral(rgb, 14)
    structure = ((~neut) & (y < 210)) | (y < 140)
    # structure still opaque after flood
    struct_opaque = structure & ~trans
    near_struct = ndimage.binary_dilation(struct_opaque, iterations=10)
    light_concrete = neut & (y >= 170) & (y <= 230) & (rgb[:, :, 0] < 245)
    restore = trans & light_concrete & near_struct
    trans[restore] = False

    # Feather without re-dilating holes into restored roofs
    opaque = ~trans
    alpha = opaque.astype(np.float32) * 255.0
    alpha = ndimage.gaussian_filter(alpha, sigma=0.8)
    alpha_u8 = np.clip(alpha, 0, 255).astype(np.uint8)
    alpha_u8[restore] = 255
    _, indices = ndimage.distance_transform_edt(~opaque, return_indices=True)
    iy, ix = indices
    out_rgb = rgb.copy()
    soft = (alpha_u8 < 250) & ~restore
    out_rgb[soft] = rgb[iy[soft], ix[soft]]
    rgba = np.dstack([out_rgb, alpha_u8])
    stats = {
        "tones": (t_hi.tolist(), t_lo.tolist()),
        "trans_pct": float((rgba[:, :, 3] < 10).mean() * 100),
        "amin": int(rgba[:, :, 3].min()),
    }
    return rgba, stats


def process_key(src: Path) -> tuple[np.ndarray, dict]:
    rgb = np.array(Image.open(src).convert("RGB"))
    t_hi, t_lo = two_checker_tones(rgb)
    seed = checker_pattern_mask(rgb, t_hi, t_lo)
    # keys: aggressive — all light-neutral near tones
    y = luma(rgb)
    neut = is_neutral(rgb, 16)
    seed |= neut & (y >= 185) & (
        (np.linalg.norm(rgb.astype(np.float32) - t_hi, axis=2) <= 20)
        | (np.linalg.norm(rgb.astype(np.float32) - t_lo, axis=2) <= 20)
        | (y >= 240)
    )
    labeled, n = ndimage.label(seed)
    min_size = max(1, int(rgb.size * 0.0005 / 3))
    seed2 = np.zeros_like(seed)
    for i in range(1, n + 1):
        comp = labeled == i
        if comp.sum() >= min_size:
            seed2 |= comp
    trans = flood_from_border(seed2)
    rgba = feather_transparent(trans, rgb)

    a = rgba[:, :, 3]
    ys, xs = np.where(a > 20)
    if len(xs) == 0:
        raise RuntimeError("key: no opaque pixels — re-cut in remove.bg")
    row_w = (a > 20).sum(axis=1)
    bows = np.where(row_w > max(50, int(0.1 * rgba.shape[1])))[0]
    bow = int(bows[0]) if len(bows) else int(ys.min())
    top = max(0, bow - 40)
    crop = rgba[top : int(ys.max()) + 1, max(0, int(xs.min()) - 4) : int(xs.max()) + 5]
    stats = {
        "tones": (t_hi.tolist(), t_lo.tolist()),
        "trans_pct": float((crop[:, :, 3] < 10).mean() * 100),
        "amin": int(crop[:, :, 3].min()),
        "size": (crop.shape[1], crop.shape[0]),
    }
    return crop, stats


def process_branch(src: Path) -> tuple[np.ndarray, dict]:
    rgb = np.array(Image.open(src).convert("RGB")).astype(np.float32)
    t_hi, t_lo = two_checker_tones(rgb.astype(np.uint8))
    bg = float(t_hi.mean())
    y = luma(rgb)
    alpha_f = np.clip((bg - y) / max(bg - 60.0, 1.0), 0.0, 1.0)
    a = np.maximum(alpha_f, 0.05)[..., None]
    fg = np.clip((rgb - (1.0 - alpha_f)[..., None] * bg) / a, 0, 255).astype(np.uint8)
    alpha = (alpha_f * 255.0).astype(np.uint8)
    alpha[alpha < 10] = 0
    rgba = np.dstack([fg, alpha])
    ys, xs = np.where(alpha > 15)
    if len(xs) == 0:
        raise RuntimeError("branch: no opaque pixels — re-cut in remove.bg")
    crop = rgba[int(ys.min()) : int(ys.max()) + 1, int(xs.min()) : int(xs.max()) + 1]
    stats = {
        "bg_tone": bg,
        "trans_pct": float((crop[:, :, 3] < 10).mean() * 100),
        "amin": int(crop[:, :, 3].min()),
        "size": (crop.shape[1], crop.shape[0]),
    }
    return crop, stats


def magenta_checker_leftover(rgba: np.ndarray, label: str) -> float:
    """
    Composite over magenta and measure leftover CHECKER (alternating light neutrals),
    not solid concrete greys.
    """
    rgb = rgba[:, :, :3].astype(np.float32)
    a = rgba[:, :, 3].astype(np.float32) / 255.0
    mag = np.array([255.0, 0.0, 255.0])
    comp = rgb * a[..., None] + mag * (1.0 - a[..., None])
    Image.fromarray(comp.astype(np.uint8)).save(HERO / f"_magenta_{label}.png")

    y = luma(comp)
    neut = (comp.max(axis=2) - comp.min(axis=2)) <= 12
    light = neut & (y >= 175) & (a > 0.15)
    # alternation
    cell = 8
    neigh = np.roll(np.roll(y, -cell, 0), -cell, 1)
    opp = np.abs(neigh - y) > 30
    leftover = light & opp
    return float(leftover.mean() * 100)


def restore_plate() -> tuple[int, int]:
    im = Image.open(ORIG_PLATE).convert("RGB")
    im.save(HERO / "plate.jpg", quality=92, optimize=True, subsampling=1)
    return im.size


def main() -> int:
    canvas = restore_plate()
    print("plate canvas", canvas)

    villa, vstats = process_villa(ORIG_VILLA, canvas)
    Image.fromarray(villa, "RGBA").save(HERO / "villa.png")
    v_left = magenta_checker_leftover(villa, "villa")
    print("villa", vstats, "checker_leftover%", round(v_left, 3))
    if vstats["amin"] != 0:
        print("FAIL villa amin")
        return 1
    if not (20 <= vstats["trans_pct"] <= 85):
        print(f"FAIL villa trans {vstats['trans_pct']:.1f}%")
        return 1
    if v_left > 2.5:
        print("FAIL villa still has checker — re-cut in remove.bg")
        return 1

    branch, bstats = process_branch(ORIG_BRANCH)
    Image.fromarray(branch, "RGBA").save(HERO / "branch.png")
    b_left = magenta_checker_leftover(branch, "branch")
    print("branch", bstats, "checker_leftover%", round(b_left, 3))
    if bstats["amin"] != 0 or b_left > 3.0:
        print("FAIL branch — re-cut in remove.bg")
        return 1

    key, kstats = process_key(ORIG_KEY)
    Image.fromarray(key, "RGBA").save(HERO / "key.png")
    k_left = magenta_checker_leftover(key, "key")
    print("key", kstats, "checker_leftover%", round(k_left, 3))
    if kstats["amin"] != 0 or k_left > 3.0:
        print("FAIL key — re-cut in remove.bg")
        return 1

    print("OK fix_alpha")
    return 0


if __name__ == "__main__":
    sys.exit(main())
