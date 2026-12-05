// Generates the raster favicon fallbacks from the same "open ring + dot" geometry as
// public/favicon.svg (light colours only: PNG/ICO icons can't follow dark mode).
// Dependency-free. Usage: node scripts/make-favicons.mjs
//   public/favicon.ico          16, 32, 48 px (PNG-in-ICO), rounded paper tile, transparent corners
//   public/apple-touch-icon.png 180 px, full-bleed square (iOS rounds the corners itself)
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const PAPER = [0xf5, 0xf2, 0xea];
const INK = [0x1d, 0x1c, 0x1a];
const SS = 4; // supersampling per axis

// Geometry in favicon.svg units (40 × 40 tile), matching its transform: translate(20 20) scale(0.05)
const R = 290 * 0.05;
const W = 46 * 0.05;
const DOT = 74 * 0.05;
const GAP_CENTER = -Math.PI / 4;
const GAP_HALF = 0.34;
const TILE_RADIUS = 9;

const angDiff = (a, b) => {
  let d = a - b;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return Math.abs(d);
};

const inRoundedTile = (x, y) => {
  const q = (v) => Math.abs(v - 20) - (20 - TILE_RADIUS);
  const qx = q(x), qy = q(y);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - TILE_RADIUS <= 0;
};

const onMark = (x, y) => {
  const dx = x - 20, dy = y - 20;
  const r = Math.hypot(dx, dy);
  return r <= DOT || (Math.abs(r - R) <= W / 2 && angDiff(Math.atan2(dy, dx), GAP_CENTER) > GAP_HALF);
};

function render(size, rounded) {
  const k = 40 / size;
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = (px + (sx + 0.5) / SS) * k, y = (py + (sy + 0.5) / SS) * k;
          if (rounded && !inRoundedTile(x, y)) continue;
          const c = onMark(x, y) ? INK : PAPER;
          r += c[0]; g += c[1]; b += c[2]; a++;
        }
      }
      const o = py * (size * 4 + 1) + 1 + px * 4;
      if (a) { raw[o] = Math.round(r / a); raw[o + 1] = Math.round(g / a); raw[o + 2] = Math.round(b / a); }
      raw[o + 3] = Math.round((a / (SS * SS)) * 255);
    }
  }
  return png(size, raw);
}

const crcTable = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
const crc32 = (buf) => {
  let c = -1;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
function png(size, raw) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e[0] = size; e[1] = size;
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8); e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const out = new URL('../public/', import.meta.url);
writeFileSync(new URL('favicon.ico', out), ico([16, 32, 48].map((size) => ({ size, data: render(size, true) }))));
writeFileSync(new URL('apple-touch-icon.png', out), render(180, false));
console.log('wrote public/favicon.ico and public/apple-touch-icon.png');
