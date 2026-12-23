#!/usr/bin/env python3
"""arch_assets.py - RE-02 (The Arch): builds the files the page needs from the delivered renders. Nothing here trusts AI "transparency" or "black".
  interior.png       -> a REAL transparent opening (delivered with a flat magenta fill, or with real alpha already, or --interior-cut FILE from remove.bg)
  exterior-frost.jpg -> rebuilt from exterior.jpg (blur, brighter, lifted shadows, less saturation): the sun stays on the same spot
  curtain.jpg, dust.jpg -> the black is made exactly 0 (they are blended with screen)
Needs numpy, scipy, pillow.   Exit code 0 = every gate passed, 2 = a gate failed (the message says which)."""
import argparse, json, os, shutil, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

def rd(p, mode='RGB'): return np.asarray(Image.open(p).convert(mode)).astype(np.float32)
def luma(a): return a[..., 0] * .2126 + a[..., 1] * .7152 + a[..., 2] * .0722
def disk(r):
    y, x = np.ogrid[-r:r + 1, -r:r + 1]; return x * x + y * y <= r * r + .5
def dil(m, r): return ndi.binary_dilation(m, disk(r)) if r > 0 else m
def ero(m, r): return ndi.binary_erosion(m, disk(r), border_value=1) if r > 0 else m
def u8(a): return np.clip(a + .5, 0, 255).astype(np.uint8)

def drop_small(m, frac):
    lab, n = ndi.label(m)
    if n == 0: return m
    keep = np.zeros(n + 1, bool); keep[1:] = ndi.sum(m, lab, range(1, n + 1)) >= frac * m.size
    return keep[lab]

def matte(S, B, M):
    """Edge pixels are mixtures of the old fill colour B and the nearest SOLID colour of the room: alpha = position on that line.
    Colour = the solid colour on every pixel within 3px of the cut, so no pink fringe of the old fill survives."""
    Ss = ndi.gaussian_filter(S, (.7, .7, 0))
    def near(core):
        d, idx = ndi.distance_transform_edt(~core, return_indices=True); return Ss[idx[0], idx[1]], d
    dB = np.sqrt(((Ss - B) ** 2).sum(-1)) * M; best = dB.copy(); F = Ss.copy()       # thin parts (hair, a railing): take the most room-like pixel nearby
    for dy in range(-2, 3):
        for dx in range(-2, 3):
            if 0 < dx * dx + dy * dy <= 5:
                sh = np.roll(dB, (dy, dx), (0, 1)); up = sh > best; best = np.where(up, sh, best); F = np.where(up[..., None], np.roll(Ss, (dy, dx), (0, 1)), F)
    c4 = ero(M, 4)
    if c4.any(): F4, d4 = near(c4); F = np.where((d4 <= 7)[..., None], F4, F)
    FB = F - B; den = (FB ** 2).sum(-1); t = ((S - B) * FB).sum(-1) / np.maximum(den, 1)
    res = np.sqrt(((S - B - t[..., None] * FB) ** 2).sum(-1))
    a = np.where((res < 30) & (den >= 225), np.clip(t, 0, 1), M.astype(np.float32))
    band = dil(M, 3) & ~ero(M, 3)
    alpha = np.where(band, a, M.astype(np.float32)); alpha[alpha < .04] = 0; alpha[alpha > .96] = 1
    return alpha, np.where((band | (alpha < 1))[..., None], F, S)

def magenta(S):
    R, G, B = S[..., 0], S[..., 1], S[..., 2]
    return (R - G > 70) & (B - G > 70) & (np.abs(R - B) < 90) & (R > 120) & (B > 120)

def cut_opening(S, log):
    """the opening is the flat magenta fill. The person and the walls are everything that is not magenta, so they can never be cut."""
    mg = drop_small(ndi.binary_opening(magenta(ndi.gaussian_filter(S, (.6, .6, 0))), disk(1)), 2e-4)
    if mg.mean() < .02: log('  interior: no flat magenta fill found (under 2%% of the frame is magenta)'); return None
    K = np.median(S[mg], 0).astype(np.float32); log('  interior: fill colour %s covers %.1f%% of the frame' % (K.astype(int).tolist(), 100 * mg.mean()))
    alpha, rgb = matte(S, np.broadcast_to(K, S.shape).copy(), ~mg)
    return alpha, rgb, K

def opening_geometry(alpha):
    H, W = alpha.shape; tr = drop_small(alpha < .5, 2e-4); ys, xs = np.nonzero(tr)
    if not len(ys): return {}
    y0, y1 = int(ys.min()), int(ys.max()); rows = []
    for f in (.05, .25, .5, .75, .95):
        y = int(y0 + f * (y1 - y0)); xx = np.nonzero(tr[y])[0]
        if len(xx): rows.append([round(100 * y / H, 1), round(100 * xx[0] / W, 1), round(100 * xx[-1] / W, 1)])
    return {'opening_bbox_pct': [round(100 * xs.min() / W, 1), round(100 * y0 / H, 1), round(100 * xs.max() / W, 1), round(100 * y1 / H, 1)], 'opening_rows_y_x0_x1_pct': rows}

def make_frost(E):
    """blur sigma = 3% of the width, brightness +20%, shadows lifted, saturation -10%. Blurred on a 1/4 grid: same look, much faster."""
    H, W, _ = E.shape; f = 4
    sm = np.asarray(Image.fromarray(u8(E)).resize((W // f, H // f), Image.LANCZOS)).astype(np.float32)
    sm = ndi.gaussian_filter(sm, (.03 * W / f, .03 * W / f, 0), mode='nearest')
    X = np.asarray(Image.fromarray(u8(sm)).resize((W, H), Image.BICUBIC)).astype(np.float32) * 1.20
    X = X + 18 * (1 - np.clip(luma(X), 0, 255) / 255)[..., None] ** 2
    L = luma(X)[..., None]; return np.clip(L + (X - L) * .90, 0, 255)

def black_fix(S):
    """levels so that the black is exactly 0. Black point per channel = median + 4 robust sigmas of the four corners (a speck or a fold in a corner cannot move it);
    if the corners are not black (the curtain reaches them), the same estimate is taken from the darkest pixels of the whole image."""
    H, W, _ = S.shape; k = max(4, int(.05 * min(H, W))); L = luma(S)
    def bpf(px): m = np.median(px, 0); return m + 4 * np.maximum(1.4826 * np.median(np.abs(px - m), 0), .5)
    cp = np.concatenate([S[:k, :k].reshape(-1, 3), S[:k, -k:].reshape(-1, 3), S[-k:, :k].reshape(-1, 3), S[-k:, -k:].reshape(-1, 3)]); bp = bpf(cp); how = 'corners'
    if luma(bp) > 40: bp = bpf(S[L <= np.percentile(L, 2) + 20]); how = 'darkest pixels'
    out = np.clip((S - bp) / (255 - bp), 0, 1) * 255; return out, bp, how, float(np.percentile(luma(out), 1))

def save_rgba(path, rgb, a): Image.fromarray(np.dstack([u8(rgb), u8(a * 255)]), 'RGBA').save(path, optimize=True)

def has_real_alpha(path):
    im = Image.open(path)
    if im.mode not in ('RGBA', 'LA', 'PA'): return False
    a = np.asarray(im.convert('RGBA'))[..., 3]; return bool(a.min() < 250 and .02 < (a < 250).mean() < .98)

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--dir', required=True, help='the images folder with exterior.jpg, interior.png, curtain.jpg, dust.jpg (results are written there)')
    ap.add_argument('--interior-cut', help='optional hand-cut RGBA of the interior (remove.bg, same framing) - used instead of the automatic cut')
    a = ap.parse_args(); d = a.dir; chk = os.path.join(d, '_check'); os.makedirs(chk, exist_ok=True)
    log = lambda *s: print(*s, flush=True); fails = []; rep = {}; res = {}; alpha = rgb = S = None
    for n in ('exterior.jpg', 'interior.png', 'curtain.jpg', 'dust.jpg'):
        if not os.path.exists(os.path.join(d, n)): fails.append(n + ' is missing in ' + d)
    if fails: log('GATES FAILED:\n - ' + '\n - '.join(fails)); sys.exit(2)
    E = rd(os.path.join(d, 'exterior.jpg')); H, W, _ = E.shape; src = a.interior_cut or os.path.join(d, 'interior.png'); Iim = Image.open(src)
    log('AUDIT    file             size        mode   real alpha'); log('         exterior.jpg    %dx%d   RGB    -' % (W, H))
    log('         interior.png    %dx%d   %s   %s' % (Iim.width, Iim.height, Iim.mode, has_real_alpha(src)))
    if (Iim.width, Iim.height) != (W, H):
        if a.interior_cut and abs(Iim.width / Iim.height - W / H) < .02:
            src = os.path.join(chk, 'interior-cut-resized.png'); Iim.convert('RGBA').resize((W, H), Image.LANCZOS).save(src)
        else: fails.append('interior.png is %dx%d but exterior.jpg is %dx%d: they must share ONE canvas size (generate interior.png again from the same first image)' % (Iim.width, Iim.height, W, H))
    if not fails:
        if has_real_alpha(src):
            rgba = np.asarray(Image.open(src).convert('RGBA')).astype(np.float32); S, alpha = rgba[..., :3], rgba[..., 3] / 255.; rgb = S; log('  interior: the file already has real alpha, kept')
        else:
            S = rd(src); r = cut_opening(S, log)
            if r is None: fails.append('interior.png: the opening is not a flat magenta fill (a fake checkerboard, a gray fill or the view itself). Generate it again with the flat magenta fill, or cut the opening in remove.bg and run again with --interior-cut <that file>')
            else: alpha, rgb = r[0], r[1]
    if alpha is not None:
        tr = alpha < .5; share = float(tr.mean()); parts = int(ndi.label(drop_small(tr, 2e-4))[1]); left_fill = float(((~tr) & magenta(rgb)).mean())
        rep.update(opening_share=round(share, 4), opening_parts=parts, pink_left_in_room=round(left_fill, 5)); rep.update(opening_geometry(alpha))
        if not .04 <= share <= .60: fails.append('the transparent opening is %.1f%% of the frame (expected 4-60%%): the cut looks wrong' % (share * 100))
        if parts > 6: fails.append('the opening is cut into %d separate pieces (expected up to 6)' % parts)
        if left_fill > 3e-4: fails.append('%.2f%% of the room is still magenta: part of the fill was not removed' % (left_fill * 100))
    if not fails:
        res['exterior-frost.jpg'] = make_frost(E)                                                  # same canvas, same sun position: it is only a blur of exterior.jpg
    for n in ('curtain.jpg', 'dust.jpg'):
        if fails: break
        S2 = rd(os.path.join(d, n)); out, bp, how, floor = black_fix(S2); key = n.split('.')[0]
        log('        %-15s %dx%d   RGB    black level %s (from %s) -> darkest 1%% after levels: %.1f' % (n, S2.shape[1], S2.shape[0], np.round(bp, 1).tolist(), how, floor)); rep[key + '_black_level'] = np.round(bp, 1).tolist(); rep[key + '_floor_after'] = round(floor, 2)
        if luma(bp) > 60: fails.append('%s: the "black" is level %.0f (dark gray). Generate it again on pure black #000000' % (n, luma(bp)))
        elif floor > 1.0: fails.append('%s: after the levels the dark floor is still %.1f (expected 0): the background is not a flat black' % (n, floor))
        res[n] = out
    dest = d if not fails else os.path.join(chk, 'failed'); os.makedirs(dest, exist_ok=True)       # fail closed: bad results never replace the project's files
    if not fails:
        bk = os.path.join(d, '_orig')
        if not os.path.isdir(bk):                                                                  # first run only: keep what was delivered
            os.makedirs(bk)
            for n in ('interior.png', 'exterior-frost.jpg', 'curtain.jpg', 'dust.jpg'):
                if os.path.exists(os.path.join(d, n)): shutil.copy(os.path.join(d, n), os.path.join(bk, n))
    if alpha is not None:
        save_rgba(os.path.join(dest, 'interior.png'), rgb, alpha)
        on_g = alpha[..., None] * rgb + (1 - alpha[..., None]) * np.array([0, 255, 0], np.float32); on_e = alpha[..., None] * rgb + (1 - alpha[..., None]) * E
        sheet = np.hstack([S, np.repeat(alpha[..., None] * 255, 3, -1), on_g, on_e]); Image.fromarray(u8(sheet)).resize((W * 2, H // 2), Image.LANCZOS).save(os.path.join(chk, 'sheet.jpg'), quality=88)
    for n, arr in res.items(): Image.fromarray(u8(arr)).save(os.path.join(dest, n), quality=92, subsampling=0)
    json.dump(rep, open(os.path.join(chk, 'report.json'), 'w'), indent=1); log(json.dumps(rep))
    if fails: log('GATES FAILED (nothing in %s was changed; any rejected files are in %s):\n - ' % (d, dest) + '\n - '.join(fails)); sys.exit(2)
    log('ALL GATES PASSED. Look at %s: panel 3 (the room over GREEN) must show no pink edge and no gray or white squares, the person untouched; panel 4 shows the room over the real view.' % os.path.join(chk, 'sheet.jpg'))

if __name__ == '__main__': main()
