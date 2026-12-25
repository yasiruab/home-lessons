// Toy blocks: a tower is always ten blocks, and single blocks stand beside the towers. Numbers are made from towers and singles.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const U = .44, PIT = .60, OW = .47, GAP = .34, COL = {orange: [0xff9a1f, 0xf76707], blue: [0x3fa9ff, 0x1569d8], green: [0x51cf66, 0x1f9a3c], pink: [0xff7eb0, 0xe03a7c], purple: [0x9b74ff, 0x6a34e8], gold: [0xffd43b, 0xf5a800]};
const smooth = q => q * q * (3 - 2 * q);
// where every block of a number stands. o.ones: more than 9 singles are allowed for a moment, before ten of them make a new tower
export const width = (n, ones = n % 10) => {const T = (n - ones) / 10, c = Math.ceil(ones / 5); return T * PIT + (T && c ? GAP : 0) + c * OW};
export function layout(n, o = {}) {const ones = o.ones ?? n % 10, T = (n - ones) / 10, w = width(n, ones), x0 = o.left ?? (o.x || 0) - w / 2, z = o.z || 0, P = [], xo = x0 + T * PIT + (T && ones ? GAP : 0); for (let t = 0; t < T; t++) for (let i = 0; i < 10; i++) P.push({x: x0 + (t + .5) * PIT, y: (i + .5) * U, z, k: i}); for (let i = 0; i < ones; i++) P.push({x: xo + (Math.floor(i / 5) + .5) * OW, y: (i % 5 + .5) * U, z, k: i % 10}); return {P, w, left: x0, z, T, ones, n, xt: x0 + T * PIT / 2, xo: xo + Math.ceil(ones / 5) * OW / 2, x: x0 + w / 2, top: T ? 10 * U : Math.min(5, ones) * U, topo: Math.min(5, ones) * U}}
export function makeBricks(S, max = 280) {
  const im = new THREE.InstancedMesh(new RoundedBoxGeometry(.425, .425, .425, 2, .075), new THREE.MeshStandardMaterial({color: 0xffffff, roughness: .36}), max), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Z = new THREE.Vector3(), c = new THREE.Color(); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; const zero = M.makeScale(0, 0, 0).clone(); S.scene.add(im);
  const D = Array.from({length: max}, (_, i) => {im.setMatrixAt(i, zero); im.setColorAt(i, c.setHex(0xffffff)); return {i, on: false, x: 0, y: 0, z: 0, s: 1, r: 0, an: null, dirty: false}}); let any = true;
  const paint = (b, hex) => {b.hex = hex; im.setColorAt(b.i, c.setHex(hex)); im.instanceColor.needsUpdate = true}, tone = (col, k) => COL[col][k % 10 < 5 ? 0 : 1];
  const B = {D, im, paint, tone, layout, width,
    add(p, col) {const b = D.find(b => !b.on); if (!b) return null; Object.assign(b, {on: true, x: p.x, y: p.y, z: p.z, s: p.s || 1, r: 0, an: null, dirty: true, col}); paint(b, tone(col, p.k || 0)); return b},
    remove(L) {for (const b of [].concat(L)) {b.on = false; b.an = null; im.setMatrixAt(b.i, zero); any = true}}, clear() {B.remove(D.filter(b => b.on))},
    // move one block there: t seconds, after d seconds, in a curve h high
    to(b, p, o = {}) {b.an = {x0: b.x, y0: b.y, z0: b.z, s0: b.s, r0: b.r, x: p.x ?? b.x, y: p.y ?? b.y, z: p.z ?? b.z, s: p.s ?? b.s, r: o.spin || 0, h: o.h || 0, t: -(o.d || 0), T: o.t || .5, fall: o.fall, end: o.end}; if (p.k !== undefined && o.tint) paint(b, tone(o.tint === true ? b.col : o.tint, p.k))},
    // a whole number. o.drop: it falls from the sky, tower by tower
    pile(n, o = {}) {const A = layout(n, o), col = o.c || 'orange'; A.c = col; A.L = A.P.map((p, i) => {const b = B.add(p, col); if (o.drop) {const g = i < A.T * 10 ? Math.floor(i / 10) : A.T + (i - A.T * 10) * .35; b.y = p.y + 7; b.s = .001; B.to(b, {...p, s: 1}, {t: .42, d: (o.d || 0) + g * .10 + p.k * .012, fall: 1})} return b}); A.time = o.drop ? (o.d || 0) + (A.T + A.ones * .35) * .10 + .6 : 0; return A},
    // these blocks go to the places of another number
    arrange(L, P, o = {}) {let m = 0; L.forEach((b, i) => {const d = (o.d || 0) + (o.group ? Math.floor(i / o.group) * (o.gap ?? .1) + (i % o.group) * .012 : i * (o.gap ?? .03)); m = Math.max(m, d); B.to(b, P[i], {t: o.t || .55, d, h: o.h ?? .5, tint: o.tint})}); return m + (o.t || .55)},
    hop(L, h = .4, t = .4) {L.forEach((b, i) => {b.an = {x0: b.x, y0: b.y, z0: b.z, s0: b.s, r0: b.r, x: b.x, y: b.y, z: b.z, s: b.s, r: 0, h, t: 0, T: t}})},
    groups(A) {const g = []; for (let t = 0; t < A.T; t++) g.push({v: 10, L: A.L.slice(t * 10, t * 10 + 10)}); for (let i = 0; i < A.ones; i++) g.push({v: 1, L: [A.L[A.T * 10 + i]]}); return g},
    step(dt) {for (const b of D) {if (!b.on) continue; const a = b.an; if (a) {a.t += dt; const q = Math.max(0, Math.min(1, a.t / a.T)), e = a.fall ? q * q : smooth(q); b.x = a.x0 + (a.x - a.x0) * e; b.z = a.z0 + (a.z - a.z0) * e; b.y = a.y0 + (a.y - a.y0) * e + Math.sin(q * Math.PI) * a.h; b.s = a.s0 + (a.s - a.s0) * Math.min(1, e * (a.fall ? 4 : 1)); b.r = a.r0 + a.r * e; b.dirty = true; if (q >= 1) {b.an = null; b.r = 0; if (a.end) a.end(b)}}
      if (b.dirty) {b.dirty = !!b.an; im.setMatrixAt(b.i, M.compose(P.set(b.x, b.y, b.z), Q.setFromEuler(E.set(0, b.r, b.r * .6)), Z.setScalar(b.s))); any = true}} if (any) {im.instanceMatrix.needsUpdate = true; any = false}}};
  S.ons.push(dt => B.step(dt)); return B}
