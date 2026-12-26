// Everyone has a body: a rounded bar on the ground, as long and as wide as the animal. Nobody may walk through anybody else.
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
// how long and how wide is this animal? (the thin end of a tail does not count)
const SHAPES = {}; export function measure(A) {
  const key = A.kind + (A.k || 1).toFixed(2); if (!SHAPES[key]) {const g = (A.I.lo || A.I.hi).geometry, P = g.attributes.position, k = A.k || 1, H = A.h / k, X = [], Z = [], st = Math.max(1, P.count / 1500 | 0); for (let i = 0; i < P.count; i += st) if (P.getY(i) < H * .92) {X.push(Math.abs(P.getX(i))); Z.push(P.getZ(i))} X.sort((a, b) => a - b); Z.sort((a, b) => a - b); const q = (L, u) => (L[Math.floor(u * (L.length - 1))] || 0) * k, z0 = q(Z, .05), z1 = q(Z, .985), r = Math.max(.1, Math.min(q(X, .96), (z1 - z0) * .5) * 1.02); SHAPES[key] = {r, b0: Math.min(z0 + r, (z0 + z1) / 2), b1: Math.max(z1 - r, (z0 + z1) / 2), z0, z1, m: r * (z1 - z0)}} return SHAPES[key]}
export const bar = (b, x, z, a) => {const s = Math.sin(a), c = Math.cos(a); return [x + s * b.b0, z + c * b.b0, x + s * b.b1, z + c * b.b1]};
// from the bar S to the point p
const toP = (px, pz, S) => {const dx = S[2] - S[0], dz = S[3] - S[1], q = dx * dx + dz * dz, k = q > 1e-9 ? cl(((px - S[0]) * dx + (pz - S[1]) * dz) / q) : 0; return [px - S[0] - dx * k, pz - S[1] - dz * k]};
// the room between two bars, and the way from B to A
export function room(SA, rA, SB, rB) {let bd = 1e9, bx = 0, bz = 0; const tr = (v, s) => {const d = Math.hypot(v[0], v[1]); if (d < bd) {bd = d; bx = v[0] * s; bz = v[1] * s}}; tr(toP(SA[0], SA[1], SB), 1); tr(toP(SA[2], SA[3], SB), 1); tr(toP(SB[0], SB[1], SA), -1); tr(toP(SB[2], SB[3], SA), -1);
  const cr = (a, b, c, d, x, z) => (c - a) * (z - b) - (d - b) * (x - a), X = cr(...SB, SA[0], SA[1]) * cr(...SB, SA[2], SA[3]) < 0 && cr(...SA, SB[0], SB[1]) * cr(...SA, SB[2], SB[3]) < 0; if (X || bd < 1e-4) {const mx = SA[0] + SA[2] - SB[0] - SB[2], mz = SA[1] + SA[3] - SB[1] - SB[3], l = Math.hypot(mx, mz); return {d: X ? -(rA + rB) - bd : bd - rA - rB, x: l > 1e-4 ? mx / l : 1, z: l > 1e-4 ? mz / l : 0}} return {d: bd - rA - rB, x: bx / bd, z: bz / bd}}
export const spotBar = (x, z) => [x, z, x, z];
