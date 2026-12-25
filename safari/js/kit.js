// Small helpers that every part uses: where a herd stands, and how to tap, count and point.
import * as THREE from 'three';
import {Sound} from 'isle/sound.js';
import {word, many, shuffle, talk} from './ui.js';
export const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), jit = k => (Math.random() - .5) * 2 * k;
// how much room each animal needs: side to side, and front to back
export const CELL = {meerkat: [1.55, 2.0], flamingo: [1.65, 2.2], zebra: [2.5, 3.2], lion: [3.0, 3.2], elephant: [4.6, 4], giraffe: [2.9, 3.4], rhino: [3.1, 3.6], leopard: [2.5, 2.8], pangolin: [2.3, 2.3], hippo: [2.9, 3.4]};
// n places in loose rows; the rows are shifted so nobody hides behind a friend
export function herd(n, id, o = {}) {const [cx, cz] = CELL[id] || [2.4, 2.8], k = o.wide || 1, rows = o.rows || (n <= 5 ? 1 : n <= 12 ? 2 : n <= 21 ? 3 : 4), out = []; let left = n; for (let r = 0; r < rows; r++) {const c = Math.ceil(left / (rows - r)); left -= c; for (let i = 0; i < c; i++) out.push({x: (o.x || 0) + (i - (c - 1) / 2) * cx * k + (rows > 1 ? (r % 2 ? .25 : -.25) * cx : 0) + jit(.14 * cx * k), z: (o.z || 0) + (r - (rows - 1) / 2) * cz + jit(.16 * cz), a: jit(.55)})} return out}
export const wide = L => {const x = L.map(p => p.x); return Math.max(...x) - Math.min(...x)};
export const fit = (L, id, o = {}) => ({x: -.9, y: .9, z: o.z || 0, pit: o.pit || .44, w: Math.max(o.min || 11, wide(L) + (CELL[id] || [2.4])[0] + 4.4), h: o.h || (id === 'giraffe' ? 9.4 : 6.5)});
// how a small group stands: like the dots of a dice, or in short rows
export const pack = (n, s = 1) => {const D = {1: [[0, 0]], 2: [[-.5, 0], [.5, 0]], 3: [[-.55, .4], [.55, .4], [0, -.5]], 4: [[-.55, -.5], [.55, -.5], [-.55, .5], [.55, .5]], 5: [[-.8, -.65], [.8, -.65], [0, 0], [-.8, .65], [.8, .65]], 6: [[-1, -.5], [0, -.5], [1, -.5], [-1, .5], [0, .5], [1, .5]], 10: [[-1, -1], [0, -1], [1, -1], [-1.5, 0], [-.5, 0], [.5, 0], [1.5, 0], [-1, 1], [0, 1], [1, 1]]}[n]; return D.map(([x, z]) => ({x: x * s, z: z * s}))}, RAD = {1: .8, 2: 1.0, 3: 1.15, 4: 1.2, 5: 1.45, 6: 1.5, 10: 2.05};
// three answers for k times n: the right one, and the numbers you get when you miss a group, add one or only plus them
export const near3 = (k, n) => {const a = k * n, c = shuffle([a + n, a - n, a + n, a - n, k + n, a + 1, a - 1].filter(v => v > 0 && v !== a)), o = [a]; for (const v of c) if (o.length < 3 && !o.includes(v)) o.push(v); return shuffle(o)}, plus = (n, k, s = ' + ') => Array(k).fill(n).join(s);
export function makeKit(S, U) {
  // wait for a tap on one of these animals
  const tapPet = L => S.hold(ok => {S.tapF = (x, y) => {const a = S.petAt(x, y, L); if (a) {S.tapF = null; ok(a)}}}), tapRing = () => S.hold(ok => {S.tapF = (x, y) => {const g = S.ringAt(x, y); if (g) {S.tapF = null; ok(g)}}});
  // every animal gets its number, one after the other, and Bolt says it
  const countUp = async (L, s = .55, o = {}) => {S.untag(); for (let i = 0; i < L.length; i++) {const n = (o.from || 0) + i + 1; S.tag(L[i], n, o.c ? o.c(i) : undefined); Sound.fx('place'); if (!o.quiet) Sound.say(word(n)); await S.wait(s)}};
  // they walk in from the side and take their places
  const arrive = async (L, P, o = {}) => {await Promise.all(L.map(async (A, i) => {const p = P[i], d = o.from === undefined ? (p.x < 0 ? -1 : 1) : o.from; if (!A.on || o.fresh) S.set(A, p.x + d * (7 + Math.random() * 2), p.z - 1.5, -d * 1.4); await S.wait(i * (o.gap ?? .06)); await S.send(A, p.x, p.z, {a: p.a, sp: o.sp || 6})}))};
  const cheer = (A, t = 1.4) => {if (A) S.cry(A); S.B.cheer = t};
  return {tapPet, tapRing, countUp, arrive, cheer}}
export {word, many, shuffle, talk, Sound, THREE};
