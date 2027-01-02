"""walk.py <work dir> <frames out> [first last step]: walks the woman through the morphed plates.

Each frame bends one plate (skirt, arm, hair, a little rise and fall) and steps two copies of the
cut-out foot beneath the hem. Work dir holds foot.png, plate5.png and the morphs in m1/ m2/ m3/."""
import os
import sys
from concurrent.futures import ThreadPoolExecutor
import cv2
import numpy as np

W, H, FPS = 1152, 1440, 30
CYCLE = 48            # frames for two steps: an unhurried stroll
CYCLES = 9
TOTAL = CYCLE * CYCLES
PAGE = np.array([239, 233, 249], np.float32)
WARM = np.array([236, 246, 255], np.float32)
WAIST, HEM, FLOOR = 580, 1250, 1334
MID = 523             # the x she walks over
REACH = 182           # how far each ankle swings either side of it
STANCE = 0.6          # share of the cycle each foot spends on the floor
ANKLE = (714, 1243)   # in foot.png
TOE, HEEL = (826, 1331), (690, 1331)
GROW = (18, 200)      # frames over which the bump grows
BORN = (238, 254)     # dissolve to the baby, under a bloom of warm light
LOOP = 20             # dissolve back to the start over the last frames

work, out = sys.argv[1:3]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def load_foot():
    f = cv2.imread(f"{work}/foot.png", cv2.IMREAD_UNCHANGED).astype(np.float32)
    f[:ANKLE[1]] = 0
    f[:, :676] = 0
    # Carry the ankle up as a shin; only a sliver ever shows below the hem
    row = f[ANKLE[1]:ANKLE[1] + 3].mean(0)
    for y in range(1060, ANKLE[1]):
        f[y] = row
    f[..., :3] *= f[..., 3:] / 255
    f[..., 3] /= 255
    return f


FOOT = load_foot()


def morph(t):
    """Plate for growth t in 0..3, mixing neighbouring in-betweens."""
    seg = min(2, int(t))
    pos = (t - seg) * 32
    i = min(31, int(pos))
    a, b = (cv2.imread(f"{work}/m{seg + 1}/{k:03d}.png").astype(np.float32) for k in (i, i + 1))
    return a + (b - a) * (pos - i)


def gait(phase):
    """Ankle offset, lift and pitch (degrees, + is toe down) for one foot."""
    phase %= 1
    if phase < STANCE:
        u = phase / STANCE
        x = REACH * (1 - 2 * u)
        pitch = -13 * (1 - smooth(u, 0, 0.16)) + 27 * smooth(u, 0.68, 1) 
        return x, 0.0, pitch
    u = (phase - STANCE) / (1 - STANCE)
    # Leaves and lands at floor speed, so the foot never jerks
    v = -2 * REACH / STANCE * (1 - STANCE)
    h00, h10, h01, h11 = 2*u**3 - 3*u**2 + 1, u**3 - 2*u**2 + u, -2*u**3 + 3*u**2, u**3 - u**2
    x = h00 * -REACH + h10 * v + h01 * REACH + h11 * v
    pitch = 27 * (1 - smooth(u, 0, 0.55)) - 13 * smooth(u, 0.45, 1)
    return x, 17 * np.sin(np.pi * u) ** 1.5, pitch


def put_foot(canvas, phase, shade):
    x, lift, pitch = gait(phase)
    a = np.deg2rad(pitch)
    c, s = np.cos(a), np.sin(a)
    pivot = TOE if pitch > 0 else HEEL  # rolls off the toe, lands on the heel
    dx = MID + x - ANKLE[0]
    M = np.array([[c, -s, pivot[0] - c * pivot[0] + s * pivot[1] + dx],
                  [s, c, pivot[1] - s * pivot[0] - c * pivot[1] - lift]], np.float32)
    # Contact shadow, softer as the foot lifts
    cx, near = MID + x + 44, 1 - lift / 26
    d = ((xx - cx) / 100) ** 2 + ((yy - FLOOR) / 9) ** 2
    canvas *= 1 - (0.20 * near * np.exp(-d * 1.4))[..., None] * np.array([0.9, 1.0, 0.75], np.float32)
    f = cv2.warpAffine(FOOT, M, (W, H), flags=cv2.INTER_CUBIC)
    f = np.clip(f, 0, 255)
    al = np.clip(f[..., 3:], 0, 1)
    canvas *= 1 - al
    canvas += f[..., :3] * shade


def bend(plate, phase, arm):
    th = 2 * np.pi * phase
    close = np.sin(th_step(phase)) ** 2
    rise = 5 * close
    t = np.clip((yy - WAIST) / (HEM - WAIST), 0, 1.15)
    # Skirt narrows as the feet pass and swings a beat behind them
    squeeze = 1 - 0.15 * close * t ** 1.6
    sway = 9 * np.sin(2 * th_step(phase) - 0.9) * t ** 2 + 3.5 * np.sin(2 * th_step(phase) - t * 4) * t
    mx = MID + (xx - MID - sway) / squeeze
    my = yy + rise * (1 - 0.35 * t)
    # Near arm swings from the shoulder
    w = np.exp(-(((xx - (480 + (yy - 480) * 0.17)) / 62) ** 2)) * smooth(yy, 470, 860) * (1 - smooth(yy, 885, 1010))
    mx -= arm * 15 * np.cos(th) * w
    # Hair lifts a little at the ends
    hair = smooth(yy, 260, 520) * (1 - smooth(xx, 400, 455)) * (1 - smooth(yy, 560, 640))
    mx -= 4.5 * np.sin(2 * th_step(phase) - 1.2) * hair
    return cv2.remap(plate, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)


def th_step(phase):
    """Angle that passes 0 and pi when both feet are down, half way between when they cross."""
    return 2 * np.pi * (phase - (STANCE - 0.5) / 2)


def skirt_alpha(img):
    # Plates are flat page pink below the hem, so whatever differs is skirt
    d = np.abs(img - PAGE).max(-1)
    return cv2.GaussianBlur(smooth(d, 8, 30).astype(np.float32), (0, 0), 0.6)


BABY = cv2.imread(f"{work}/plate5.png").astype(np.float32)


def compose(plate, phase, arm):
    body = bend(plate, phase, arm)
    frame = np.broadcast_to(PAGE, (H, W, 3)).copy()
    put_foot(frame, phase + 0.5, 0.93)
    put_foot(frame, phase, 1.0)
    a = np.where(yy < 1120, 1, skirt_alpha(body))[..., None].astype(np.float32)
    return frame * (1 - a) + body * a


def render(n):
    phase = n / CYCLE
    born = smooth(n, *BORN)
    again = smooth(n, TOTAL - LOOP, TOTAL)
    grown = 3 * smooth(n, *GROW)
    frame = compose(morph(grown), phase, 1) if born < 1 else 0
    if born > 0:
        frame = frame * (1 - born) + compose(BABY, phase, 0) * born
    light = max(0, 1 - abs(n - sum(BORN) / 2) / 26)
    if light > 0:
        glow = np.exp(-(((xx - 560) / 330) ** 2 + ((yy - 520) / 430) ** 2)) * 0.8 * smooth(light, 0, 1)
        frame = frame + (WARM - frame) * glow[..., None]
    if again > 0:
        frame = frame * (1 - again) + compose(morph(0), phase, 1) * again
    cv2.imwrite(f"{out}/{n:04d}.png", np.clip(frame + 0.5, 0, 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 1])


if __name__ == "__main__":
    os.makedirs(out, exist_ok=True)
    first, last, step = (int(a) for a in sys.argv[3:6]) if len(sys.argv) > 3 else (0, TOTAL, 1)
    cv2.setNumThreads(1)
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(render, range(first, last, step)))
