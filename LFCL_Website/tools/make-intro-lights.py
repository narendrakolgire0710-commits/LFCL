#!/usr/bin/env python3
"""
Generates the three lighting textures used by the LFCL stadium intro (assets/intro-*.webp).

  python3 tools/make-intro-lights.py

Needs: Python 3, numpy, Pillow.  The textures are baked once so the browser only has to
composite three small images (no live blur / blend effects), which keeps the intro smooth on phones.
  intro-lights.webp           1280x720  five soft volumetric floodlight beams + light pools on the pitch (landscape)
  intro-lights-portrait.webp   720x1280 three beams (phones in portrait)
  intro-flare.webp             512x512  lens flare: bloom + anamorphic streak + starburst + faint halo ring
Light heads sit at 9 / 29 / 50 / 71 / 91 % of the width (see .ld-rig in index.html) - keep them in sync.
"""
import os, numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
WARM = np.array([255, 246, 222], np.float32)
rng = np.random.default_rng(7)

def smooth_noise(W, H, cw, ch, lo, hi):
    n = rng.random((ch, cw)).astype(np.float32)
    im = Image.fromarray((n * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    return lo + (np.asarray(im, np.float32) / 255.0) * (hi - lo)

def beams(W, H, heads, half_angle):
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    asp = W / H
    X, Y = xs / W * asp, ys / H                     # aspect-corrected units (height = 1)
    I = np.zeros((H, W), np.float32)
    pool = np.zeros((H, W), np.float32)
    for lx in heads:
        tx = lx + (0.5 - lx) * 0.55                 # every light aims a little toward the centre
        L = np.array([lx * asp, 0.035]); T = np.array([tx * asp, 1.02])
        d = (T - L) / np.linalg.norm(T - L)
        vx, vy = X - L[0], Y - L[1]
        r = np.hypot(vx, vy) + 1e-6
        ang = np.arccos(np.clip((vx * d[0] + vy * d[1]) / r, -1, 1))
        cone = np.exp(-(ang / half_angle) ** 2 * 2.2)           # soft outer cone
        core = np.exp(-(ang / (half_angle * 0.36)) ** 2 * 2.0)  # brighter inner core
        I += (0.62 * cone + 0.38 * core) * (0.14 + 0.86 * np.exp(-r * 1.0))
        cx, cy = tx * asp, 0.935                                # pool of light where the beam lands
        pool += np.exp(-(((X - cx) / (0.26 * asp / 1.78)) ** 2 + ((Y - cy) / 0.05) ** 2))
    A = 1 - np.exp(-I * 1.15)
    A = A * smooth_noise(W, H, 26, 15, 0.78, 1.0)               # volumetric haze: gentle uneven density
    A = np.clip(A * 0.74 + pool * 0.11, 0, 1)
    A += (rng.random((H, W)).astype(np.float32) - 0.5) / 255.0  # dither against banding
    rgb = np.broadcast_to(WARM, (H, W, 3))
    return np.dstack([rgb, np.clip(A, 0, 1)[..., None] * 255]).astype(np.uint8)

def flare(S=512):
    ys, xs = np.mgrid[0:S, 0:S].astype(np.float32)
    x, y = (xs - S / 2) / S, (ys - S / 2) / S
    g = lambda v, s: np.exp(-(v / s) ** 2)
    bloom = 1.0 * g(np.hypot(x, y), 0.07) + 0.3 * g(np.hypot(x, y), 0.2)
    streak = 0.42 * g(x, 0.22) * g(y, 0.009)                    # anamorphic horizontal streak (cool tint)
    star = 0.42 * g(y, 0.2) * g(x, 0.008) + 0.24 * g((x + y) / 1.414, 0.006) * g((x - y) / 1.414, 0.16) \
         + 0.24 * g((x - y) / 1.414, 0.006) * g((x + y) / 1.414, 0.16)
    ring = 0.07 * g(np.hypot(x, y) - 0.2, 0.006)
    layers = [(bloom, (255, 247, 226)), (streak, (170, 208, 255)), (star, (255, 238, 196)), (ring, (255, 255, 255))]
    prem = sum(a[..., None] * np.array(c, np.float32) for a, c in layers)
    alpha = np.clip(sum(a for a, _ in layers), 0, 1)
    rgb = np.clip(prem / np.maximum(alpha[..., None], 1e-4), 0, 255)
    return np.dstack([rgb, alpha[..., None] * 255]).astype(np.uint8)

def save(arr, name, q):
    p = os.path.join(OUT, name)
    Image.fromarray(arr, 'RGBA').save(p, 'WEBP', quality=q, alpha_quality=92, method=6)
    print(f'{name:28} {arr.shape[1]}x{arr.shape[0]}  {os.path.getsize(p)/1024:.0f} KB')

if __name__ == '__main__':
    save(beams(1280, 720, [0.09, 0.29, 0.50, 0.71, 0.91], 0.25), 'intro-lights.webp', 80)
    save(beams(720, 1280, [0.29, 0.50, 0.71], 0.3), 'intro-lights-portrait.webp', 80)
    save(flare(), 'intro-flare.webp', 86)
