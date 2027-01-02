"""plates.py <keys dir> <out dir>: evens each photo's backdrop to the page pink and lifts the feet
off it, leaving plates of the woman without feet, the skirt's matte, and one cut-out foot."""
import sys
import cv2
import numpy as np

W, H = 1152, 1440
PAGE = np.array([239, 233, 249], np.float32)  # #F9E9EF as BGR
HEM_TOP = 1175  # the feet are below this line and the hands above it


def blur(a, s):
    return cv2.GaussianBlur(a, (0, 0), s)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def dress_matte(img):
    lab = cv2.cvtColor((img / 255).astype(np.float32), cv2.COLOR_BGR2LAB)
    # The dress is far redder than skin, sandals or backdrop, and not yellow
    return smooth(lab[..., 1] - np.maximum(0, lab[..., 2] - 12) * 1.5, 12.5, 18)


# The cream blanket is too close to the backdrop to find by colour, so photo 5 marks it by hand
BLANKET = np.array([[585, 385], [648, 348], [690, 352], [712, 400], [716, 440], [690, 500], [672, 522], [610, 520], [578, 490]])


def flatten(img, known=None):
    lab = cv2.cvtColor((img / 255).astype(np.float32), cv2.COLOR_BGR2LAB)
    edge = np.concatenate([lab[:300, :250].reshape(-1, 3), lab[:900, -250:].reshape(-1, 3)])
    ref = np.median(edge, 0)
    chroma = np.hypot(lab[..., 1] - ref[1], lab[..., 2] - ref[2])
    seed = ((chroma > 7) | (lab[..., 0] < 70)).astype(np.uint8)
    seed = cv2.morphologyEx(seed, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(seed)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] < 1500:
            seed[labels == i] = 0
    sure = cv2.erode(seed, np.ones((7, 7), np.uint8))
    near = cv2.dilate(seed, np.ones((31, 31), np.uint8))
    gc = np.full(seed.shape, cv2.GC_BGD, np.uint8)
    gc[near > 0] = cv2.GC_PR_BGD
    gc[seed > 0] = cv2.GC_PR_FGD
    gc[sure > 0] = cv2.GC_FGD
    if known is not None:
        cv2.fillPoly(gc, [known], cv2.GC_FGD)
    cv2.grabCut(img.astype(np.uint8), gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 3, cv2.GC_INIT_WITH_MASK)
    fg = ((gc == cv2.GC_FGD) | (gc == cv2.GC_PR_FGD)).astype(np.uint8)
    # Only her: leftover patches of studio shadow are separate pieces
    _, labels, stats, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)))
    fg = (labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    # Backdrop colour everywhere, filled in behind her from either side
    w = (cv2.dilate(fg, np.ones((13, 13), np.uint8)) == 0).astype(np.float32)
    num, den = np.zeros_like(img), np.zeros_like(w)
    for s, k in ((12, 1), (40, 1e-2), (150, 1e-4)):
        num += k * blur(img * w[..., None], s)
        den += k * blur(w, s)
    flat = img * (PAGE / (num / (den[..., None] + 1e-9)))
    keep = blur(cv2.dilate(fg, np.ones((9, 9), np.uint8)).astype(np.float32), 3)[..., None]
    return np.clip(flat * keep + PAGE * (1 - keep), 0, 255), fg


def main(keys, out):
    for i in range(1, 6):
        img = cv2.resize(cv2.imread(f"{keys}/{i}.jpg"), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
        flat, fg = flatten(img, BLANKET if i == 5 else None)
        rows = np.arange(H)[:, None]
        skirt = dress_matte(flat)
        big = cv2.morphologyEx((skirt > 0.5).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
        _, labels, stats, _ = cv2.connectedComponentsWithStats(big)
        big = (labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.float32)
        skirt = blur(big, 0.9)
        below = smooth(rows, HEM_TOP - 12, HEM_TOP)
        alpha = (1 - below) + below * skirt
        plate = flat * alpha[..., None] + PAGE * (1 - alpha[..., None])
        cv2.imwrite(f"{out}/plate{i}.png", plate)
        if i == 1:
            # The leading foot, cut out for both legs
            feet = ((fg > 0) & (big < 0.5) & (rows > HEM_TOP)).astype(np.uint8)
            feet[:, : int(0.58 * W)] = 0
            feet = cv2.morphologyEx(feet, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
            _, labels, stats, _ = cv2.connectedComponentsWithStats(feet)
            k = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
            foot = (labels == k).astype(np.float32)
            cv2.imwrite(f"{out}/foot.png", np.dstack([flat, blur(foot, 0.9) * 255]).astype(np.uint8))


main(*sys.argv[1:])
