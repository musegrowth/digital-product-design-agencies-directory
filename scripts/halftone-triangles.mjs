// Generates public/patterns/halftone-triangles.svg: a tessellated grid of
// up/down triangles whose size falls off from a dense point at the top right,
// so the pattern fades out toward the left and bottom. Used as a CSS mask, so
// only the shape matters; colour comes from the element it masks.
//   node scripts/halftone-triangles.mjs
import fs from "node:fs";

const W = 900;
const H = 520;
const S = 30; // triangle side
const TH = S * Math.sqrt(3) / 2;
const CENTER = { x: W * 0.8, y: H * 0.2 };
const RADIUS = W * 0.72;
const MAX_SCALE = 0.78; // keep white gaps even where densest

const r1 = (n) => Math.round(n * 10) / 10;
const parts = [];

for (let row = 0; row * TH < H + TH; row++) {
  for (let col = 0; col * (S / 2) < W + S; col++) {
    const up = (row + col) % 2 === 0;
    const x0 = col * (S / 2) - S / 2;
    const y0 = row * TH;
    const pts = up
      ? [[x0 + S / 2, y0], [x0 + S, y0 + TH], [x0, y0 + TH]]
      : [[x0, y0], [x0 + S, y0], [x0 + S / 2, y0 + TH]];
    const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
    const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;

    // Elliptical falloff, stretched sideways so it fades more slowly to the left.
    const dx = (cx - CENTER.x) / RADIUS;
    const dy = (cy - CENTER.y) / (RADIUS * 0.7);
    const t = Math.max(0, 1 - Math.hypot(dx, dy));
    const scale = MAX_SCALE * Math.pow(t, 1.15);
    if (scale < 0.07) continue;

    const p = pts.map(([x, y]) => [r1(cx + (x - cx) * scale), r1(cy + (y - cy) * scale)]);
    parts.push(`M${p[0][0]} ${p[0][1]}L${p[1][0]} ${p[1][1]}L${p[2][0]} ${p[2][1]}Z`);
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${parts.join("")}"/></svg>\n`;
fs.writeFileSync("public/patterns/halftone-triangles.svg", svg);
console.log(`${parts.length} triangles, ${(svg.length / 1024).toFixed(1)} KB`);
