// Shared parts for the labs: drawing, sounds, reading aloud, labels, arrows and small page helpers.
import * as THREE from 'three';
export {THREE};
// inside the lesson website the page around the lab keeps the stars and the sound setting
export const host = (() => {try {return parent !== window && parent.__labs || null} catch (e) {return null}})();
export const TEST = /[?&]test/.test(location.search);
export const canvas = document.getElementById('c');
export const R = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST});
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1;
export const $ = (s, r = document) => r.querySelector(s);
export const el = (tag, props = {}, ...kids) => {const e = document.createElement(tag); for (const k in props) k in e ? e[k] = props[k] : e.setAttribute(k, props[k]); e.append(...kids); return e};
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
export const rng = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296);
// soft studio reflections, so metal and paint look real
let envTex = null;
export function env() {
  if (envTex) return envTex;
  const s = new THREE.Scene(), g = new THREE.SphereGeometry(20, 32, 16), c = [], a = new THREE.Color(0xeaf6ff), b = new THREE.Color(0x9b8f80), m = new THREE.Color(), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {m.copy(b).lerp(a, clamp(p.getY(i) / 16 + .45, 0, 1)); c.push(m.r * .9, m.g * .9, m.b * .9)}
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.BackSide})));
  for (const [x, y, z, w, h, v] of [[-8, 11, 5, 7, 5, 7], [9, 9, 7, 4, 8, 5], [0, 14, -7, 11, 3, 5]]) {const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(v, v, v), side: THREE.DoubleSide})); q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q)}
  const pm = new THREE.PMREMGenerator(R); envTex = pm.fromScene(s, .03).texture; pm.dispose(); return envTex;
}
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({color, roughness: .5, metalness: 0, ...o});
export const metal = (color, r = .25) => mat(color, {metalness: 1, roughness: r});
export const mesh = (par, geo, m, x = 0, y = 0, z = 0) => {const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par && par.add(o); return o};
export function tex(w, h, draw, rep) {const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) {t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep)} return t}
export function speckle(base, spots, n, rep, size = 2, len = 0, seed = 7) {const r = rng(seed); return tex(512, 512, (g, w, h) => {g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) {g.globalAlpha = .15 + r() * .5; g.fillStyle = g.strokeStyle = spots[r() * spots.length | 0]; const x = r() * w, y = r() * h, s = size * (.4 + r()); if (len) {g.lineWidth = s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * len * .6, y - r() * len); g.stroke()} else {g.beginPath(); g.arc(x, y, s, 0, 7); g.fill()}}}, rep)}
export function wood(base = '#d9a066', dark = '#a8703a', rep = [1, 1], planks = 4, seed = 3) {const r = rng(seed); return tex(1024, 1024, (g, w, h) => {const ph = h / planks; for (let k = 0; k < planks; k++) {g.globalAlpha = 1; g.fillStyle = base; g.fillRect(0, k * ph, w, ph); g.globalAlpha = r() * .16; g.fillStyle = dark; g.fillRect(0, k * ph, w, ph);
  for (let i = 0; i < 46; i++) {const y = k * ph + r() * ph, a = r() * 5, f = .003 + r() * .006, p = r() * 9; g.globalAlpha = .06 + r() * .2; g.strokeStyle = dark; g.lineWidth = .6 + r() * 2; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, clamp(y + Math.sin(x * f + p) * a, k * ph, k * ph + ph)); g.stroke()}
  if (planks > 1) {g.globalAlpha = .55; g.fillStyle = '#5b3716'; g.fillRect(0, k * ph, w, 2.5)}}}, rep)}
// words that float in the 3D picture and always face you
export function label(text, {bg = '#ffffff', fg = '#2b2350', h = .6, px = 64} = {}) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), s = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthTest: false, toneMapped: false})); s.renderOrder = 20; let last;
  s.set = (t, b = bg, f = fg) => {if (last === t + b) return s; last = t + b; const font = `600 ${px}px Fredoka, sans-serif`; g.font = font; const w = Math.ceil(g.measureText(t).width) + px, H = Math.ceil(px * 1.5); c.width = w; c.height = H; g.font = font; g.fillStyle = b; g.beginPath(); g.roundRect(2, 2, w - 4, H - 4, H / 2); g.fill(); g.fillStyle = f; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(t, w / 2, H / 2 + px * .05);
    s.material.map?.dispose(); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; s.material.map = x; s.material.needsUpdate = true; s.scale.set(h * w / H, h, 1); return s};
  return s.set(text);
}
// a force arrow; set(length) with a minus sign turns it round
export function arrow(color, th = .11) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({color, depthTest: false, transparent: true, toneMapped: false}); const b = new THREE.Mesh(new THREE.CylinderGeometry(th, th, 1, 16), m), c = new THREE.Mesh(new THREE.ConeGeometry(th * 2.5, th * 4, 20), m); b.renderOrder = c.renderOrder = 15; g.add(b, c);
  g.set = L => {const a = Math.abs(L), s = Math.sign(L) || 1, hd = Math.min(th * 4, a * .6), bl = Math.max(.001, a - hd); g.visible = a > .04; b.scale.y = bl; b.position.y = s * bl / 2; c.scale.setScalar(hd / (th * 4)); c.position.y = s * (bl + hd / 2); c.rotation.x = s < 0 ? Math.PI : 0; return g};
  return g.set(0);
}
// ---------- sounds, all made in code ----------
let ac = null, out = null; export const Sound = {on: host ? host.sound() : true};
export const wake = () => {if (!Sound.on || TEST) return; if (!ac) {try {ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .55; out.connect(ac.destination)} catch (e) {}} else if (ac.state === 'suspended') ac.resume()};
addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);
export function tone(f, d = .15, {type = 'sine', to, vol = .3, at = 0} = {}) {if (!ac || !Sound.on) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); to && o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d)}
export function noise(d = .2, f = 900, vol = .4, q = .8) {if (!ac || !Sound.on) return; const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = ac.createBufferSource(); s.buffer = b; const l = ac.createBiquadFilter(); l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; const g = ac.createGain(); g.gain.value = vol; s.connect(l).connect(g).connect(out); s.start()}
export const sfx = {thud: h => {tone(90 + 60 * (1 - h), .25, {to: 40, vol: .25 + .5 * h}); noise(.18, 300, .2 + .5 * h)}, soft: () => noise(.15, 1800, .08), clack: () => {tone(1500, .05, {type: 'square', vol: .12}); tone(2300, .07, {vol: .2}); noise(.05, 3000, .5)}, click: () => tone(660, .06, {vol: .15}), flip: () => tone(300, .18, {to: 700, vol: .15}), go: () => {tone(440, .1, {vol: .2}); tone(660, .14, {vol: .2, at: .09})}, splat: () => {noise(.35, 500, .8); tone(160, .3, {to: 50, vol: .4})}, star: () => {tone(880, .1, {vol: .2}); tone(1320, .2, {vol: .2, at: .08})}, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .28, {type: 'triangle', vol: .28, at: i * .11})), no: () => tone(220, .16, {to: 170, type: 'triangle', vol: .2})};
let voice; const pick = () => {try {const v = speechSynthesis.getVoices(); voice = v.find(x => /en-GB/i.test(x.lang) && /female|libby|sonia|serena|google/i.test(x.name)) || v.find(x => /en-(GB|AU)/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang))} catch (e) {}};
try {pick(); speechSynthesis.onvoiceschanged = pick} catch (e) {}
// Dec 26: Sprinkles has her own recorded voice (voice.js); this is the spare for sentences without a recording, such as maths questions with new numbers
let own = null; export const setVoice = v => {own = v}, audio = () => {if (!ac) wake(); return ac && out ? {ac, out, vol: 1.9} : null};
export function say(t, force) {if (TEST || !(Sound.on || force)) return; if (own && Sound.on) own.say(t); else byDevice(t)}
export function byDevice(t) {try {speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s.,!?'’:-]/gu, ' ')); if (voice) u.voice = voice; u.lang = voice?.lang || 'en-GB'; u.rate = .95; if (own) u.pitch = 1.45; speechSynthesis.speak(u)} catch (e) {}}
export const hush = () => {own?.stop(); try {speechSynthesis.cancel()} catch (e) {}};
// ---------- confetti ----------
export function confetti(n = 90) {if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const box = $('#cfb'), cols = ['#ff6b9d', '#ffd43b', '#4dabf7', '#51cf66', '#ff922b', '#b197fc'];
  for (let i = 0; i < n; i++) {const e = el('i', {className: 'cf'}); e.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 6]};width:${6 + Math.random() * 7}px;height:${9 + Math.random() * 8}px`; box.append(e); e.animate([{transform: 'translateY(-30px) rotate(0)'}, {transform: `translate(${(Math.random() - .5) * 160}px,${box.clientHeight + 40}px) rotate(${Math.random() * 1000}deg)`}], {duration: 1500 + Math.random() * 1600, delay: Math.random() * 350, easing: 'cubic-bezier(.2,.5,.7,1)', fill: 'backwards'}).onfinish = () => e.remove()}}
// ---------- the speech bubble ----------
export function bubble(html, {speak} = {}) {const b = $('#say'); $('#sayT').innerHTML = html; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (speak) say(html)}
// ---------- missions ----------
const store = {get: k => {try {return JSON.parse(localStorage.getItem(k)) || []} catch (e) {return []}}, set: (k, v) => {try {localStorage.setItem(k, JSON.stringify(v))} catch (e) {}}};
export class Missions {
  constructor(key, groups) {this.key = 'labs-' + key; this.groups = groups; this.id = key; this.done = new Set(host ? host.stars(key) : store.get(this.key))}
  show(tab) {this.tab = tab; const box = $('#missions'); box.replaceChildren(...this.groups[tab].map((m, i) => {const id = tab + i, d = this.done.has(id); return el('li', {className: d ? 'done' : ''}, el('span', {className: 'tick', textContent: d ? '⭐' : i + 1}), el('span', {innerHTML: m.t}))})); const nx = this.groups[tab].findIndex((m, i) => !this.done.has(tab + i)); $('#next').innerHTML = nx < 0 ? '<b>⭐⭐⭐</b> All missions done!' : `<b>Mission ${nx + 1}</b> ` + this.groups[tab][nx].t}
  win(tab, i, msg, speak) {const id = tab + i; if (this.done.has(id)) return false; this.done.add(id); host ? host.win(this.id, id) : store.set(this.key, [...this.done]); this.show(this.tab); sfx.win(); confetti(); if (msg) bubble('<b>⭐ Mission done!</b> ' + msg, {speak}); return true}
  reset() {this.done.clear(); store.set(this.key, []); this.show(this.tab)}
}
// ---------- controls for the panel ----------
export function choice(title, opts, get, set) {const w = el('fieldset', {className: 'ch'}, el('legend', {textContent: title})), row = el('div', {className: 'row'}); w.append(row);
  const bs = opts.map(([v, t, sub]) => {const b = el('button', {type: 'button', innerHTML: t + (sub ? `<small>${sub}</small>` : '')}); b.dataset.v = v; b.onclick = () => {if (get() === v) return; sfx.click(); set(v); w.sync()}; return b}); row.append(...bs);
  w.sync = () => bs.forEach((b, i) => b.setAttribute('aria-pressed', get() === opts[i][0])); w.sync(); return w}
export function slider(title, min, max, step, get, set, fmt) {const o = el('output', {textContent: fmt(get())}), i = el('input', {type: 'range', min, max, step}); i.value = get(); i.oninput = () => {set(+i.value); o.textContent = fmt(+i.value)}; const l = el('label', {className: 'sl'}, el('span', {}, title + ' ', o), i); l.sync = () => {i.value = get(); o.textContent = fmt(get())}; return l}
// free a scene's memory when a lab closes
export const free = s => s.traverse(o => {o.geometry?.dispose(); for (const m of [].concat(o.material || [])) {for (const k in m) m[k]?.isTexture && m[k].dispose(); m.dispose()}});
// where on the 3D table a finger or the mouse points
export function picker(cam) {const ray = new THREE.Raycaster(), v = new THREE.Vector2(), pl = new THREE.Plane(), n = new THREE.Vector3(), o = new THREE.Vector3(); const aim = e => {const r = canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); cam.updateMatrixWorld(); ray.setFromCamera(v, cam)};
  return {flat: (e, y = 0) => {aim(e); pl.set(n.set(0, 1, 0), -y); return ray.ray.intersectPlane(pl, o) ? o.clone() : null}, wall: (e, z = 0) => {aim(e); pl.set(n.set(0, 0, 1), -z); return ray.ray.intersectPlane(pl, o) ? o.clone() : null}, hit: (e, list) => {aim(e); list.forEach(o => o.updateWorldMatrix(true, true)); return ray.intersectObjects(list, true)[0]}}}
export const shuffle = a => {a = [...a]; for (let i = a.length; --i > 0;) {const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]} return a};
export const fr = (a, b) => `<span class="fr" role="img" aria-label="${a} over ${b}"><i>${a}</i><i>${b}</i></span>`;
// a steady engine rumble; rumble(0) is quiet, rumble(1) is full power
let rum = null;
export function rumble(v, f = 220) {if (!ac || !Sound.on) {if (rum) rum.g.gain.value = 0; return} if (!rum) {const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) {l = l * .96 + (Math.random() * 2 - 1) * .12; a[i] = l * 2.2} const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const p = ac.createBiquadFilter(); p.type = 'lowpass'; const g = ac.createGain(); g.gain.value = 0; s.connect(p).connect(g).connect(out); s.start(); rum = {g, p}} rum.g.gain.setTargetAtTime(v * .7, ac.currentTime, .08); rum.p.frequency.setTargetAtTime(f, ac.currentTime, .1)}
