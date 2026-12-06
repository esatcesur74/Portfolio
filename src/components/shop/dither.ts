const cache = new Map<string, Promise<string>>();
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Returns a data URL of an ordered-dither (thermal print) version of the image, cover-cropped to w×h. */
export function thermal(src: string, w = 640, h = 400, cell = 2): Promise<string> {
  const key = `${src}|${w}|${h}|${cell}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const p = new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const g = c.getContext("2d", { willReadFrequently: true })!;
      const s = Math.max(w / img.width, h / img.height);
      g.drawImage(img, (w - img.width * s) / 2, 0, img.width * s, img.height * s);
      const d = g.getImageData(0, 0, w, h).data;
      g.fillStyle = "#fbfbf8";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#111";
      for (let y = 0; y < h; y += cell)
        for (let x = 0; x < w; x += cell) {
          const i = (y * w + x) * 4;
          let l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
          l = Math.pow(l, 2.4);
          l = Math.min(1, Math.max(0, (l - 0.5) * 1.5 + 0.5));
          if (l < (BAYER[(y / cell) % 4][(x / cell) % 4] + 0.5) / 16) g.fillRect(x, y, cell, cell);
        }
      resolve(c.toDataURL("image/png"));
    };
    img.onerror = reject;
    img.src = src;
  });
  cache.set(key, p);
  return p;
}
