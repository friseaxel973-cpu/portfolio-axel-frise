"""Génère les papiers déchirés du site (calques PNG/WebP avec transparence)."""
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

OUT = '/home/claude/work/site/img/paper/'
rng = np.random.default_rng(7)


def hexrgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float)


def fractal2d(h, w, base=6, octaves=6, persistence=.55, seed=None):
    r = np.random.default_rng(seed)
    out = np.zeros((h, w))
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        gh, gw = max(2, int(h / w * base * 2 ** o) + 2), base * 2 ** o + 2
        g = r.standard_normal((gh, gw))
        up = nd.zoom(g, (h / gh * 1.02, w / gw * 1.02), order=3)[:h, :w]
        if up.shape != (h, w):
            up = np.pad(up, ((0, h - up.shape[0]), (0, w - up.shape[1])), mode='edge')
        out += up * amp
        tot += amp
        amp *= persistence
    return out / tot


def fractal1d(n, base=8, octaves=7, persistence=.55, seed=None):
    r = np.random.default_rng(seed)
    out = np.zeros(n)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        k = base * 2 ** o + 2
        g = r.standard_normal(k)
        out += np.interp(np.linspace(0, k - 1, n), np.arange(k), g) * amp
        tot += amp
        amp *= persistence
    return out / tot


def paper_rgb(h, w, color, seed=0, mottle=.05, grain=.045):
    c = hexrgb(color)
    m = fractal2d(h, w, base=3, octaves=4, seed=seed)  # nuages doux
    g = np.random.default_rng(seed + 1).standard_normal((h, w))
    g = nd.gaussian_filter(g, .6)
    # fibres : traits fins aléatoires
    fib = np.zeros((h, w))
    r = np.random.default_rng(seed + 2)
    for _ in range(int(h * w / 5000)):
        y, x = r.integers(0, h), r.integers(0, w)
        L = r.integers(6, 28)
        ang = r.uniform(0, np.pi)
        xs = (x + np.cos(ang) * np.arange(L)).astype(int)
        ys = (y + np.sin(ang) * np.arange(L)).astype(int)
        ok = (xs >= 0) & (xs < w) & (ys >= 0) & (ys < h)
        fib[ys[ok], xs[ok]] += r.uniform(.4, 1)
    fib = nd.gaussian_filter(fib, .5)
    f = 1 + m * mottle + g * grain * .5 + fib * .05
    return np.clip(c[None, None, :] * f[:, :, None], 0, 255)


def torn_from_sdf(sdf, color, seed=0, rim=(3, 9), rimcol='#F4F0E6', shade=True, shadow=(5, 9, .32)):
    """sdf < 0 = intérieur (en px). Renvoie une image RGBA avec bord déchiré + liseré fibreux."""
    h, w = sdf.shape
    n_edge = fractal2d(h, w, base=12, octaves=6, seed=seed) * 7.0          # irrégularité du contour
    n_hi = np.random.default_rng(seed + 9).standard_normal((h, w))
    n_hi = nd.gaussian_filter(n_hi, .7) * 1.6                                # fibres
    s = sdf + n_edge + n_hi
    rimw = rim[0] + (rim[1] - rim[0]) * (fractal1d(h * w, base=40, seed=seed + 3).reshape(h, w) * .5 + .5)
    rimw = nd.gaussian_filter(rimw, 3)
    outer = np.clip(.5 - s, 0, 1)                                            # tout le papier
    inner = np.clip(.5 - (s + rimw), 0, 1)                                   # partie colorée
    base = paper_rgb(h, w, color, seed=seed)
    rimc = paper_rgb(h, w, rimcol, seed=seed + 5, mottle=.03, grain=.08)
    rgb = base * inner[:, :, None] + rimc * (1 - inner[:, :, None])
    if shade:  # léger relief près du bord coloré
        e = np.clip(-(s + rimw) / 10, 0, 1)
        rgb *= (.93 + .07 * e)[:, :, None]
    a = outer
    if shadow:
        sh = nd.gaussian_filter(np.roll(outer, -shadow[0], axis=0), shadow[1]) * shadow[2]
        sh[:max(shadow[0], 1)] *= 0
        tot = a + sh * (1 - a)
        rgb = rgb * (a / np.maximum(tot, 1e-6))[:, :, None] + np.array([12, 22, 15])[None, None, :] * (sh * (1 - a) / np.maximum(tot, 1e-6))[:, :, None]
        a = tot
    img = Image.fromarray(np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), (np.clip(a, 0, 1) * 255).astype(np.uint8)]), 'RGBA')
    return img


def ridge_sdf(w, h, ridge):
    """Bande : intérieur sous la crête ridge(x) (px depuis le haut)."""
    ys = np.arange(h)[:, None]
    return ridge[None, :] - ys


def save(img, name, q=88):
    img.save(OUT + name, quality=q, method=6)
    print(name, img.size)


