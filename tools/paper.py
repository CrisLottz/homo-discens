# Makes assets/paper.webp: a seamless tile of old laid paper (grain, fibres, wire lines). Needs numpy and Pillow.
#   python tools/paper.py
# Only the fine texture lives here. Stains, folds and burnt edges are drawn once over the whole sheet (src/sheet.js),
# because a big stain inside a tile would give the repetition away.
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N = 1024
rng = np.random.default_rng(1543)

def noise(beta, low=1):  # seamless by construction: random phases with a power-law spectrum
    f = np.fft.fftfreq(N) * N
    r = np.hypot(*np.meshgrid(f, f)); r[0, 0] = 1
    amp = np.where(r < low, 0, r ** -beta)
    x = np.fft.ifft2(amp * np.exp(2j * np.pi * rng.random((N, N)))).real
    return x / x.std()

cloud, grain, fine = noise(1.55, 3), noise(0.85, 12), noise(0.15, 60)
fib = Image.new("L", (N * 3, N * 3), 0); d = ImageDraw.Draw(fib)  # fibres, drawn on a 3x3 grid so they wrap around
for _ in range(620):
    x, y, a, bend, n = rng.random() * N, rng.random() * N, rng.random() * 6.28, rng.normal(0, .09), rng.integers(8, 26)
    pts = []
    for _ in range(n):
        pts.append((x, y)); x += np.cos(a) * 3; y += np.sin(a) * 3; a += bend
    v = int(rng.integers(40, 150))
    for i in range(3):
        for j in range(3): d.line([(px + i * N, py + j * N) for px, py in pts], fill=v, width=1)
fib = np.asarray(fib.filter(ImageFilter.GaussianBlur(.7)).crop((N, N, 2 * N, 2 * N)), float) / 255
yy, xx = np.mgrid[0:N, 0:N]
laid = np.sin(yy * 2 * np.pi * 128 / N + cloud * .5)                        # the fine wires of the mould
chain = np.exp(-((((xx + cloud * 2) % (N / 4)) - N / 8) / 2.2) ** 2)          # and the thicker ones that hold them
tone = cloud * .030 + grain * .021 + fine * .014 + laid * .011 - chain * .035 - fib * .11
base = np.array([224, 202, 156]) / 255
warm = np.array([.75, 1.0, 1.45])  # what gets darker also gets browner
img = np.clip(base * (1 + tone[..., None] * warm), 0, 1)
out = os.path.join(os.path.dirname(__file__), "..", "assets", "paper.webp")
Image.fromarray((img * 255).astype("uint8")).save(out, quality=62, method=6)
print(os.path.getsize(out) // 1024, "KB")
