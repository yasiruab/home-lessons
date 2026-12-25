// Smooth sculpting: describe a shape by distance, then turn it into a mesh (surface nets).
import {THREE} from './common.js';
const {min, max, abs, sqrt, hypot} = Math;
export const ell = (x, y, z, cx, cy, cz, a, b, c) => {x -= cx; y -= cy; z -= cz; const k = hypot(x / a, y / b, z / c), q = hypot(x / a / a, y / b / b, z / c / c); return q ? k * (k - 1) / q : -min(a, b, c)};
export const cap = (x, y, z, a, b, r0, r1 = r0) => {const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = max(0, min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))); return hypot(px - bx * t, py - by * t, pz - bz * t) - (r0 + (r1 - r0) * t)};
export const smin = (a, b, k) => {const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25}, smax = (a, b, k) => -smin(-a, -b, k);
export function sculpt(f, lo, hi, s) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / s) + 1), [X, Y, Z] = n, v = new Float32Array(X * Y * Z), id = new Int32Array(X * Y * Z).fill(-1), P = [], I = [], at = (i, j, k) => i + X * (j + Y * k);
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) v[at(i, j, k)] = f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s);
  const C = [0, 1, X, X + 1, X * Y, X * Y + 1, X * Y + X, X * Y + X + 1], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {const o = at(i, j, k); let x = 0, y = 0, z = 0, m = 0; for (const [a, b] of E) {const p = v[o + C[a]], q = v[o + C[b]]; if (p < 0 === q < 0) continue; const t = p / (p - q); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; m++} if (m) {id[o] = P.length / 3; P.push(lo[0] + (i + x / m) * s, lo[1] + (j + y / m) * s, lo[2] + (k + z / m) * s)}}
  const quad = (a, b, c, d, fl) => {if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d)};
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {const o = at(i, j, k), a = v[o] < 0; if (a !== v[o + 1] < 0) quad(id[o - X - X * Y], id[o - X * Y], id[o], id[o - X], !a); if (a !== v[o + X] < 0) quad(id[o - 1 - X * Y], id[o - 1], id[o], id[o - X * Y], !a); if (a !== v[o + X * Y] < 0) quad(id[o - 1 - X], id[o - X], id[o], id[o - 1], !a)}
  const N = [], e = s * .4; for (let q = 0; q < P.length; q += 3) {const [x, y, z] = [P[q], P[q + 1], P[q + 2]], a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = hypot(a, b, c) || 1; N.push(a / l, b / l, c / l)}
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
