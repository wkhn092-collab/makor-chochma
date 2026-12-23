#!/usr/bin/env python3
"""hero_assets.py - build villa.png (REAL alpha), plate.jpg and windows.jpg from ONE scene render,
and clean key.png (flat magenta) / branch.png (dark on white). Nothing here trusts AI "transparency".
Needs numpy, scipy, pillow.   Exit code 0 = every gate passed, 2 = a gate failed (message says which)."""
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

def fill_holes(m, max_frac=.05):
    holes = ndi.binary_fill_holes(m) & ~m
    lab, n = ndi.label(holes)
    if n == 0: return m
    keep = np.zeros(n + 1, bool); keep[1:] = ndi.sum(holes, lab, range(1, n + 1)) <= max_frac * m.size
    return m | keep[lab]

# ---- smooth sky/sea model: what the picture would look like WITHOUT the villa -------------------------------
# B(y,x) = L(y) + s(y)*(x-xc) + residual.  L = row colour of the clean left strip, s = a tilt per row fitted ONLY on pixels that
# still look like sky/sea, residual = smooth correction learned from the visible sky/sea and faded to zero inside the villa.
# The villa can never be absorbed into the model, because every inlier must stay within a tolerance of the left-strip colour.
def smooth(S): return ndi.gaussian_filter(S, (1.2, 1.2, 0))

def left_col(Ss):
    W = Ss.shape[1]; return ndi.gaussian_filter(np.median(Ss[:, int(.01 * W):int(.18 * W)], axis=1), (1.0, 0))[:, None, :]

def tilt_model(Ss, L, inl):
    H, W, _ = Ss.shape; x = (np.arange(W) - .10 * W)[None, :, None].astype(np.float32); w = inl[..., None]
    s = ndi.gaussian_filter1d(((x * w) * (Ss - L)).sum(1) / (((x * w) * x).sum(1) + .016 * W ** 3), 10, axis=0)
    s *= np.minimum(1, 10 / (np.sqrt((s ** 2).sum(-1, keepdims=True)) * .9 * W + 1e-6))     # tilt may never move the model by more than 10 levels
    return L + s[:, None, :] * x

def refine(Ss, B, M, T):
    H, W, _ = Ss.shape; f = 8; w8 = W // f * f; k = (~dil(M, 8)).astype(np.float32)          # smooth in x on a 1/8 grid: fast
    ds = lambda a: a[:, :w8].reshape(H, w8 // f, f, *a.shape[2:]).mean(2)
    sg = (3, .06 * W / f); num = ndi.gaussian_filter(ds((Ss - B) * k[..., None]), (*sg, 0)); den = ndi.gaussian_filter(ds(k), sg)[..., None]
    r = ndi.zoom(np.clip(num / np.maximum(den, 1e-3), -T, T) * np.clip(den / .05, 0, 1), (1, f, 1), order=1)
    return B + np.pad(r, ((0, 0), (0, W - w8), (0, 0)), mode='edge')

def dev(Ss, B): return np.sqrt(((Ss - B) ** 2).sum(-1))

def tidy(m, hi=None):
    if hi is not None:                                   # hysteresis: weak pixels survive only if they touch a strong one
        lab, n = ndi.label(m); ok = np.zeros(n + 1, bool); ok[np.unique(lab[hi & m])] = True; ok[0] = False; m = ok[lab]
    m = drop_small(m, 3e-4)
    p = np.pad(m, 6); p = ndi.binary_closing(p, disk(3)); m = p[6:-6, 6:-6]
    return drop_small(fill_holes(m), 3e-4)

def keep_main(m):
    """keep the biggest part plus anything within 1.2% of the frame width of it (a cypress next to the roof); drops stray cloud/glare blobs"""
    lab, n = ndi.label(m)
    if n <= 1: return m
    main = lab == 1 + int(np.argmax(ndi.sum(m, lab, range(1, n + 1))))
    near = ndi.distance_transform_edt(~main) <= .012 * m.shape[1]
    ids = np.unique(lab[near & m]); ids = ids[ids > 0]; return np.isin(lab, ids)

def extract(S, T):
    Ss = smooth(S); L = left_col(Ss); inl = dev(Ss, L) < T - 2
    for _ in range(3): B = tilt_model(Ss, L, inl); d = dev(Ss, B); inl = d < T - 2
    M = keep_main(tidy(d > T, d > 1.6 * T))
    for _ in range(2):
        B2 = refine(Ss, B, M, T); d = dev(Ss, B2); M = keep_main(tidy(d > T, d > 1.6 * T))
    return M, refine(Ss, B, M, T)

def model_from_mask(S, M, T=16):
    Ss = smooth(S); L = left_col(Ss); B = tilt_model(Ss, L, ~dil(M, 8)); return refine(Ss, B, M, T)

# ---- alpha: exact two-colour matting in a 2px band around the silhouette ----------------------------------------
def matte(S, B, M):
    """Edge pixels are mixtures of the old background and the nearest SOLID colour of the villa: alpha = position on that line.
    Colour = the solid colour, on every pixel within 3px of the silhouette, so no fringe of the old background survives."""
    Ss = ndi.gaussian_filter(S, (.7, .7, 0))
    def near(core):
        d, idx = ndi.distance_transform_edt(~core, return_indices=True); return Ss[idx[0], idx[1]], d
    dB = np.sqrt(((Ss - B) ** 2).sum(-1)) * M; best = dB.copy(); F = Ss.copy()       # thin parts: take the most villa-like pixel nearby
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

def grain_like(S, known, shape, rng):
    hp = (S - ndi.gaussian_filter(S, (1.5, 1.5, 0)))[ero(known, 4)]
    sd = 1.4826 * np.median(np.abs(hp - np.median(hp, 0)), 0)
    n = ndi.gaussian_filter(rng.standard_normal(shape), (.5, .5, 0)); return n / n.std((0, 1)) * sd

def make_plate(S, M, B):
    rng = np.random.default_rng(7); Md = dil(M, 6); w = ndi.gaussian_filter(Md.astype(np.float32), 2.5)[..., None]
    return S * (1 - w) + (B + grain_like(S, ~Md, S.shape, rng)) * w

def make_windows(rgb, alpha, width):
    R, G, Bc = rgb[..., 0], rgb[..., 1], rgb[..., 2]; L = luma(rgb); solid = alpha > .8; best = None
    for r, rb, l in ((140, 35, 110), (120, 30, 90), (160, 45, 130), (180, 55, 150), (100, 25, 70)):
        lit = ndi.binary_closing(solid & (R >= r) & (R - Bc >= rb) & (L >= l), disk(1)); share = lit.sum() / max(solid.sum(), 1)
        if .004 <= share <= .30: best = (lit, share); break
        if best is None or abs(np.log(max(share, 1e-6) / .05)) < abs(np.log(max(best[1], 1e-6) / .05)): best = (lit, share)
    lit, share = best; win = rgb * lit[..., None] / 255.
    glow = ndi.gaussian_filter(win, (.012 * width, .012 * width, 0)); out = 1 - (1 - win) * (1 - .35 * glow)
    reach = ndi.gaussian_filter(dil(alpha > .2, 6).astype(np.float32), 1.0)[..., None]
    return u8(out * reach * 255), share

# ---- key (flat magenta) and branch (dark on white) -----------------------------------------------------------
def ring(a, f=.01):
    h, w = a.shape[:2]; t = max(2, int(min(h, w) * f)); m = np.zeros((h, w), bool); m[:t] = m[-t:] = True; m[:, :t] = m[:, -t:] = True; return m

def clean_key(S, log):
    rg = ring(S); bg = np.median(S[rg], 0); flat = float(np.std(S[rg], 0).max())
    if flat > 12: log('  key: background is not flat (std %.1f). Regenerate it on flat magenta.' % flat); return None
    M = drop_small(np.sqrt(((ndi.gaussian_filter(S, (.6, .6, 0)) - bg) ** 2).sum(-1)) > 45, 5e-5)
    return matte(S, np.broadcast_to(bg, S.shape).astype(np.float32), M)

def clean_branch(S, log):
    L = luma(S); bgL = L[ring(S) & (L > 150)]; lo = float(np.percentile(bgL, 10)) if bgL.size else 255.     # the DARKER background tone (a checker has two)
    a = np.clip((lo - L) / (lo - 60), 0, 1); a[a < .08] = 0
    idx = ndi.distance_transform_edt(a < .9, return_distances=False, return_indices=True)
    return a, np.where(a[..., None] >= .9, S, S[idx[0], idx[1]])

def save_rgba(path, rgb, a): Image.fromarray(np.dstack([u8(rgb), u8(a * 255)]), 'RGBA').save(path, optimize=True)

def has_real_alpha(path):
    im = Image.open(path)
    if im.mode not in ('RGBA', 'LA', 'PA'): return False
    a = np.asarray(im.convert('RGBA'))[..., 3]; return bool(a.min() < 250 and .02 < (a < 250).mean() < .98)

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--scene', required=True, help='the full scene render (16:9): villa + cliff + sea + sky')
    ap.add_argument('--out', required=True, help='the images folder: villa.png, plate.jpg, windows.jpg (and key.png, branch.png) are written here')
    ap.add_argument('--villa', help='optional hand-cut RGBA of the villa (remove.bg, same 16:9 framing) - used instead of the automatic cut')
    ap.add_argument('--key', help='key render on flat magenta (or a PNG that already has real alpha)')
    ap.add_argument('--branch', help='branch render on flat white (or a PNG that already has real alpha)')
    a = ap.parse_args(); out = a.out; chk = os.path.join(out, '_check'); os.makedirs(chk, exist_ok=True)
    log = lambda *s: print(*s, flush=True); fails = []; rep = {}
    S = rd(a.scene); H, W, _ = S.shape; log('scene %dx%d' % (W, H))
    if abs(W / H - 16 / 9) > .02: fails.append('the scene is %dx%d, not 16:9 - generate it again at 16:9' % (W, H))
    if a.villa:
        V = np.asarray(Image.open(a.villa).convert('RGBA').resize((W, H), Image.LANCZOS)).astype(np.float32)
        M = V[..., 3] > 127; B = model_from_mask(S, M); alpha = V[..., 3] / 255.; rgb = V[..., :3]; log('villa: the hand-cut file is used')
    else:
        best = None
        for T in (16, 12, 22, 30):
            M, B = extract(S, T); cov = M.mean(); left = M[:, :int(W * .12)].mean(); n = ndi.label(M)[1]
            ok = .08 <= cov <= .65 and left < 5e-4 and n <= 8
            log('  threshold %2d: villa = %.1f%% of the frame, %d part(s), %s' % (T, cov * 100, n, 'ok' if ok else 'rejected')); best = best or (M, B, T)
            if ok: best = (M, B, T); break
        M, B, T = best; alpha, rgb = matte(S, B, M); rep['threshold'] = T
    alpha = alpha * dil(drop_small(alpha > .5, 5e-5), 4)                      # no stray specks outside the real shapes
    P = make_plate(S, M, B); win, share = make_windows(rgb, alpha, W)
    comp = alpha[..., None] * rgb + (1 - alpha[..., None]) * P; err = np.abs(comp - S).mean(-1)
    solid = alpha > .5; rows = solid.sum(1); wide = np.nonzero(rows > .08 * W)[0]; cov = float(solid.mean())
    left = float((alpha[:, :int(W * .12)] > .05).mean()); parts = int(ndi.label(drop_small(solid, 5e-5))[1])
    rep.update(villa_share=round(cov, 4), parts=parts, left_strip=round(left, 5), recomposite_mean_err=round(float(err.mean()), 3),
               recomposite_p99_err=round(float(np.percentile(err, 99)), 2), lit_share_of_villa=round(float(share), 4),
               roof_y_pct=round(100 * float(wide[0]) / H, 1) if len(wide) else None, top_y_pct=round(100 * float(np.nonzero(rows)[0][0]) / H, 1) if solid.any() else None,
               left_x_pct=round(100 * float(np.nonzero(solid.any(0))[0][0]) / W, 1) if solid.any() else None)
    if len(wide):                                                          # where the tall roof is (for the word and for --fx on mobile)
        lab, n = ndi.label(solid[min(H - 1, int(wide[0]) + 4)]); run = np.argmax(np.bincount(lab[lab > 0])) if n else 0; xs = np.nonzero(lab == run)[0] if n else np.array([0])
        rep.update(roof_x_pct=round(100 * float(xs.mean()) / W, 1), roof_x0_pct=round(100 * float(xs[0]) / W, 1), roof_x1_pct=round(100 * float(xs[-1]) / W, 1))
    if not .08 <= cov <= .65: fails.append('the villa covers %.1f%% of the frame (expected 8-65%%)' % (cov * 100))
    if left > 5e-4: fails.append('the left 12%% of the frame is not clean sea/sky (%.2f%% of it was marked as villa)' % (left * 100))
    if parts > 8: fails.append('%d separate parts: the sky/sea is not smooth enough (clouds, waves, glare)' % parts)
    if err.mean() > 2.5 or np.percentile(err, 99) > 16: fails.append('villa over plate does not reproduce the scene (mean %.2f, p99 %.1f)' % (err.mean(), np.percentile(err, 99)))
    if not .003 <= share <= .35: fails.append('the lit windows are %.2f%% of the villa (expected 0.3-35%%): the scene needs warm lit windows' % (share * 100))
    extra = {}; mag = np.array([255, 0, 255], np.float32)
    for name, src, fn in (('key', a.key, clean_key), ('branch', a.branch, clean_branch)):
        if not src: continue
        if has_real_alpha(src): rgba = np.asarray(Image.open(src).convert('RGBA')).astype(np.float32); extra[name] = (rgba[..., :3], rgba[..., 3] / 255.); log('%s: the file already has real alpha, kept' % name); continue
        r = fn(rd(src), log)
        if r is None: fails.append(name + '.png: the background is not flat'); continue
        extra[name] = (r[1], r[0]); rep[name + '_opaque_share'] = round(float((r[0] > .5).mean()), 4)
        if not .002 <= rep[name + '_opaque_share'] <= .6: fails.append('%s.png: %.1f%% is opaque, the cut looks wrong' % (name, rep[name + '_opaque_share'] * 100))
    dest = out if not fails else os.path.join(chk, 'failed'); os.makedirs(dest, exist_ok=True)       # fail closed: bad results never replace the project's files
    if not fails:
        bk = os.path.join(out, '_orig')
        if not os.path.isdir(bk):                                      # first run only: keep what was delivered
            os.makedirs(bk)
            for n in ('villa.png', 'plate.jpg', 'windows.jpg', 'key.png', 'branch.png'):
                if os.path.exists(os.path.join(out, n)): shutil.copy(os.path.join(out, n), os.path.join(bk, n))
    save_rgba(os.path.join(dest, 'villa.png'), rgb, alpha); Image.fromarray(u8(P)).save(os.path.join(dest, 'plate.jpg'), quality=92, subsampling=0)
    Image.fromarray(win).save(os.path.join(dest, 'windows.jpg'), quality=92, subsampling=0)
    for name, (c, al) in extra.items():
        save_rgba(os.path.join(dest, name + '.png'), c, al); v = al[..., None] * c + (1 - al[..., None]) * mag
        Image.fromarray(u8(v)).save(os.path.join(chk, name + '-on-magenta.jpg'), quality=90)
    on_mag = alpha[..., None] * rgb + (1 - alpha[..., None]) * mag
    sheet = np.hstack([S, np.repeat(alpha[..., None] * 255, 3, -1), on_mag, P]); Image.fromarray(u8(sheet)).resize((W * 2, H // 2), Image.LANCZOS).save(os.path.join(chk, 'sheet.jpg'), quality=88)
    Image.fromarray(u8(np.clip(err * 10, 0, 255))).save(os.path.join(chk, 'recomposite-error-x10.png'))
    json.dump(rep, open(os.path.join(chk, 'report.json'), 'w'), indent=1); log(json.dumps(rep))
    if fails: log('GATES FAILED (nothing in %s was changed; the rejected files are in %s):\n - ' % (out, dest) + '\n - '.join(fails)); sys.exit(2)
    log('ALL GATES PASSED. Look at %s: panel 3 (villa on magenta) must show no grey or white squares, panel 4 (plate) must show no building.' % os.path.join(chk, 'sheet.jpg'))

if __name__ == '__main__': main()
