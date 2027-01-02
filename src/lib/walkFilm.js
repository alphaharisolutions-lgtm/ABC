// The homepage walking film, built by tools/walk-film/build.sh: 97 frames in public/walk, of which
// every 16th is an original photograph that also exists at full size in public/walk/hd.
const FRAMES = 97;
export const KEY = 16;
const COARSE = 8; // every 8th frame stays decoded, so a fast scroll always has something to show
const WINDOW = 7; // plus this many either side of the current one
const FOCUS = { x: 0.56, y: 0.4 }; // where the womb sits in a frame: the camera pushes in around it

const name = (i) => String(i).padStart(3, '0');
export const stillUrl = (i) => `/walk/still/${name(i)}.jpg`;

const fetchBlob = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.blob();
};

export async function createWalkFilm(canvas) {
  const phone = Math.min(window.innerWidth, window.innerHeight) < 640;
  const size = phone ? 'sm' : 'lg';
  const sharpSize = phone ? 'lg' : 'hd';
  const ctx = canvas.getContext('2d');
  const blobs = new Map();
  const bitmaps = new Map();
  const decoding = new Set();
  const sharpBlobs = new Map();
  let sharp = null; // { frame, bitmap }: one full-size photograph at a time
  let sharpPending = -1;
  let view = { frame: 0, zoom: 1 };
  let stopped = false;

  const wanted = (i) => i % COARSE === 0 || Math.abs(i - view.frame) <= WINDOW;

  const decode = async (i) => {
    if (bitmaps.has(i) || decoding.has(i) || !blobs.has(i)) return;
    decoding.add(i);
    try {
      const bitmap = await createImageBitmap(blobs.get(i));
      if (stopped || !wanted(i)) bitmap.close();
      else bitmaps.set(i, bitmap);
    } finally {
      decoding.delete(i);
    }
  };

  const tidy = () => {
    for (const [i, bitmap] of bitmaps) {
      if (!wanted(i)) {
        bitmap.close();
        bitmaps.delete(i);
      }
    }
    const centre = Math.round(view.frame);
    for (let d = 0; d <= WINDOW; d++) {
      for (const i of [centre + d, centre - d]) {
        if (i >= 0 && i < FRAMES && !bitmaps.has(i)) decode(i).then(draw).catch(() => {});
      }
    }
  };

  const sharpen = async (i) => {
    if (sharp?.frame === i || sharpPending === i) return;
    sharpPending = i;
    try {
      if (!sharpBlobs.has(i)) sharpBlobs.set(i, await fetchBlob(`/walk/${sharpSize}/${name(i)}.avif`));
      const bitmap = await createImageBitmap(sharpBlobs.get(i));
      if (stopped || sharpPending !== i) {
        bitmap.close();
        return;
      }
      sharp?.bitmap.close();
      sharp = { frame: i, bitmap };
      draw();
    } catch {
      // the film frame stays up instead
    } finally {
      if (sharpPending === i) sharpPending = -1;
    }
  };

  const pick = () => {
    const centre = Math.round(view.frame);
    if (sharp?.frame === centre) return sharp.bitmap;
    for (let d = 0; d < FRAMES; d++) {
      const found = bitmaps.get(centre - d) ?? bitmaps.get(centre + d);
      if (found) return found;
    }
    return null;
  };

  function draw() {
    const img = pick();
    const { width, height } = canvas;
    if (stopped || !img || !width || !height) return;
    // At zoom 1 she stands on the bottom edge; as it grows, the womb drifts to
    // mid-canvas, low enough to keep her head in shot
    const fit = Math.min(width / img.width, height / img.height);
    const w0 = img.width * fit;
    const h0 = img.height * fit;
    const w = w0 * view.zoom;
    const h = h0 * view.zoom;
    const k = Math.min(1, (view.zoom - 1) / 0.35);
    const restX = (width - w0) / 2 + FOCUS.x * w0;
    const restY = height - h0 + FOCUS.y * h0;
    const x = restX + (width * 0.5 - restX) * k - FOCUS.x * w;
    const y = restY + (height * 0.57 - restY) * k - FOCUS.y * h;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, x, y, w, h);
    // Melt the photograph's edges into the page
    ctx.globalCompositeOperation = 'destination-in';
    for (const [gradient, inset] of [
      [ctx.createLinearGradient(x, 0, x + w, 0), 0.16],
      [ctx.createLinearGradient(0, Math.max(0, y), 0, Math.min(height, y + h)), 0.05],
    ]) {
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(inset, '#000');
      gradient.addColorStop(1 - inset, '#000');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }
  }

  const load = async (i) => {
    blobs.set(i, await fetchBlob(`/walk/${size}/${name(i)}.avif`));
    if (wanted(i)) await decode(i);
  };

  await load(0); // rejects where AVIF is unsupported, and the caller falls back to stills

  const observer = new ResizeObserver(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    draw();
  });
  observer.observe(canvas);
  sharpen(0);

  // Coarse to fine, so an early scroll already has the whole walk in rough steps
  const queue = [...new Set([16, 8, 4, 2, 1].flatMap((step) => Array.from({ length: Math.ceil(FRAMES / step) }, (_, i) => i * step)))].slice(1);
  for (let worker = 0; worker < 6; worker++) {
    (async () => {
      while (queue.length && !stopped) {
        await load(queue.shift()).then(draw).catch(() => {});
      }
    })();
  }

  return {
    show(frame, zoom) {
      view = { frame, zoom };
      tidy();
      draw();
      const key = Math.round(frame / KEY) * KEY;
      if (Math.abs(frame - key) < 4) sharpen(key);
    },
    dispose() {
      stopped = true;
      observer.disconnect();
      bitmaps.forEach((b) => b.close());
      bitmaps.clear();
      sharp?.bitmap.close();
    },
  };
}
