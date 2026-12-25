// The bakery and rocket parts are used here too. They ask for their own common.js; index.html gives them this light one, without a page or a second screen.
import * as THREE from 'three';
export {THREE};
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
export const rng = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296);
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({color, roughness: .5, metalness: 0, ...o});
export const metal = (color, r = .25) => mat(color, {metalness: 1, roughness: r});
export const mesh = (par, geo, m, x = 0, y = 0, z = 0) => {const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par && par.add(o); return o};
export function tex(w, h, draw, rep) {const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) {t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep)} return t}
export function speckle(base, spots, n, rep, size = 2, len = 0, seed = 7) {const r = rng(seed); return tex(512, 512, (g, w, h) => {g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) {g.globalAlpha = .15 + r() * .5; g.fillStyle = g.strokeStyle = spots[r() * spots.length | 0]; const x = r() * w, y = r() * h, s = size * (.4 + r()); if (len) {g.lineWidth = s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * len * .6, y - r() * len); g.stroke()} else {g.beginPath(); g.arc(x, y, s, 0, 7); g.fill()}}}, rep)}
export function wood(base = '#d9a066', dark = '#a8703a', rep = [1, 1], planks = 4, seed = 3) {const r = rng(seed); return tex(1024, 1024, (g, w, h) => {const ph = h / planks; for (let k = 0; k < planks; k++) {g.globalAlpha = 1; g.fillStyle = base; g.fillRect(0, k * ph, w, ph); g.globalAlpha = r() * .16; g.fillStyle = dark; g.fillRect(0, k * ph, w, ph);
  for (let i = 0; i < 46; i++) {const y = k * ph + r() * ph, a = r() * 5, f = .003 + r() * .006, p = r() * 9; g.globalAlpha = .06 + r() * .2; g.strokeStyle = dark; g.lineWidth = .6 + r() * 2; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, clamp(y + Math.sin(x * f + p) * a, k * ph, k * ph + ph)); g.stroke()}
  if (planks > 1) {g.globalAlpha = .55; g.fillStyle = '#5b3716'; g.fillRect(0, k * ph, w, 2.5)}}}, rep)}

const no = () => {}; export const $ = q => document.querySelector(q), tone = no, noise = no, sfx = new Proxy({}, {get: () => no}), confetti = no, say = no, hush = no, env = no, TEST = false, host = null, Sound = {on: false}, wake = no;
export const picker = no, free = no;
