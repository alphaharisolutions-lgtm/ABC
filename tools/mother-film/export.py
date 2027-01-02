"""export.py <work dir> <keys dir> <public/mother>: writes the web versions of the plates, foot and womb pictures."""
import os
import sys
import cv2
import numpy as np

work, keys, out = sys.argv[1:]
PLATES = 13


def plate(src, name):
    img = cv2.imread(src)[50:1430, 120:1020]
    for size, dims, q in (("lg", None, 90), ("sm", (720, 1104), 86)):
        os.makedirs(f"{out}/{size}", exist_ok=True)
        im = img if dims is None else cv2.resize(img, dims, interpolation=cv2.INTER_AREA)
        cv2.imwrite(f"{out}/{size}/{name}.webp", im, [cv2.IMWRITE_WEBP_QUALITY, q])


for i in range(PLATES):
    at = i * 96 // (PLATES - 1)  # 96 in-betweens from flat to full term
    seg = min(2, at // 32)
    plate(f"{work}/m{seg + 1}/{at - seg * 32:03d}.png", i)
plate(f"{work}/plate5.png", "baby")

foot = cv2.imread(f"{work}/foot.png", cv2.IMREAD_UNCHANGED)
foot[:, :676] = 0
foot[1060:1243] = foot[1243:1246].mean(0).astype(np.uint8)  # carry the ankle up as a shin, behind the hem
cv2.imwrite(f"{out}/foot.webp", foot[1060:1350, 660:880], [cv2.IMWRITE_WEBP_QUALITY, 95])

# The four stages on the plate, each cropped square around its sac: centre x, centre y, half width (1000ths)
os.makedirs(f"{out}/womb", exist_ok=True)
sheet = cv2.imread(f"{keys}/stages.jpg")
k = len(sheet) / 1000
half = len(sheet) // 2
for i, (x, y, r) in enumerate(((246, 246, 74), (245, 238, 172), (265, 223, 200), (240, 240, 258))):
    row, col = divmod(i, 2)
    panel = sheet[row * half + 3:(row + 1) * half - 3, col * half + 3:(col + 1) * half - 3]
    pad = half // 2
    panel = cv2.copyMakeBorder(panel, pad, pad, pad, pad, cv2.BORDER_REFLECT)
    x, y, r = (int(v * k) for v in (x, y, r))
    crop = panel[pad + y - r:pad + y + r, pad + x - r:pad + x + r]
    crop = cv2.resize(crop, (512, 512), interpolation=cv2.INTER_AREA if r > 256 else cv2.INTER_CUBIC)
    if i == 0:  # bare red lining reads as a stain on the dress, so leave the seed in a pale, warm glow
        far = np.hypot(*(np.mgrid[:512, :512] - 256)) / 256
        pale = np.clip((far - 0.14) / 0.12, 0, 1)[..., None] * 0.78
        crop = (crop * (1 - pale) + np.array([196, 208, 250]) * pale).astype(np.uint8)
    cv2.imwrite(f"{out}/womb/{i}.webp", crop, [cv2.IMWRITE_WEBP_QUALITY, 88])
