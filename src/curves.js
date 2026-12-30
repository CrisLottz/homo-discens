// The little geometry the drawings share. A line is { c: the four points of its Bezier curve, pts, len: length up to each point }.
const TAU = Math.PI * 2;
function random(seed) { // small deterministic generator: the drawing is identical every time
  let a = [...seed].reduce((v, c) => Math.imul(v ^ c.charCodeAt(0), 16777619), 2166136261);
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const measure = (pts) => { let s = 0; return { pts, len: pts.map((p, i) => (s += i ? apart(p, pts[i - 1]) : 0)) }; };
const bezier = ([p, a, b, q], n = 90) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map((k) => u * u * u * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t * t * t * q[k]); });
const curve = (c) => ({ c, ...measure(bezier(c)) });
function pointAt({ pts, len }, s) { // the point at a length along the line, and its direction
  let i = len.findIndex((v) => v >= s); if (i < 0) i = pts.length - 1; if (i === 0) i = 1;
  const t = Math.min(1, Math.max(0, (s - len[i - 1]) / (len[i] - len[i - 1] || 1))), a = pts[i - 1], b = pts[i], l = apart(a, b) || 1;
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, tx: (b[0] - a[0]) / l, ty: (b[1] - a[1]) / l };
}
const nearest = ({ pts, len }, p) => { let best = 1e9, at = 0; pts.forEach((q, i) => { const d = apart(p, q); if (d < best) { best = d; at = i; } }); return [best, len[at]]; }; // [distance, length along the line]
function twoRows(name) { // long names break where both halves are closest in length
  const words = name.split(" "); if (name.length < 12 || words.length < 2) return [name];
  const cuts = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]);
  return cuts.sort((x, y) => Math.max(x[0].length, x[1].length) - Math.max(y[0].length, y[1].length))[0];
}
