// The gifts from Sanush's newest lessons. Each one comes to the island when its last adventure is done. Every gift looks after itself here; the island only asks: step, tap, wall.
import * as THREE from 'three';
import {groundY, SEA} from './terrain.js';
import {Sound} from './sound.js';
const PI = Math.PI, $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
// o: {scene, isle, B, CAM, bolt, tip, DV, dive, fire, owned, animals, goTo, places, free, town}
export function makeGifts(o) {
  const {B, CAM, tip} = o, L = [], btn = $('#bGift'); let chk = 0, cur = null; const all = () => o.all() || null, has = k => all() || o.owned().includes(`P:${k}-boss`);
  const menu = (k, t, view) => {o.places[k] = view; const b = document.createElement('button'); b.type = 'button'; b.className = 'hot'; b.textContent = t; b.onclick = () => {Sound.start(); $('#map').hidden = true; o.veil(() => o.goTo(k))}; $('#bFunp').after(b); return b};
  // --- the yellow submarine: it floats off the beach, and Bolt dives in it ---
  L.push({k: 'sub', async make() {
    const {makeSub} = await import('../../sub/js/world.js'), s = makeSub(), K = .46, g = s.g; g.scale.setScalar(K); o.scene.add(g); const b = $('#bDive'); let home = null, inn = false, tl = 0; b.textContent = '🌊 Dive in my submarine!';
    const spot = () => {const an = o.animals(); if (!an || !an.BEACH) return null; const t = an.out; for (const r of [-9, 9, -13, 13, -5]) for (let k = 7; k < 20; k += .5) {const x = an.BEACH.x + t.x * k - t.z * r, z = an.BEACH.z + t.z * k + t.x * r; if (groundY(x, z) < SEA - 1.5) return {x, z, a: Math.atan2(-t.z, t.x) * 1 + .5}} return null};
    return {step(dt, T, day, cp) {home ||= spot(); s.lit.emissiveIntensity = .5 + 1.6 * (1 - day); if (o.DV.on) {if (!inn) {inn = true; CAM.dist *= 1.3; CAM.d = CAM.dist} g.visible = true; o.bolt.visible = false; const w = B.v > .1 ? 1 : .35; s.prop.rotation.x += dt * (2 + 9 * w); tl += ((B.v > .1 ? 1 : 0) - tl) * Math.min(1, dt * 2); g.position.set(B.x, B.y + .95 + Math.sin(T * 1.1) * .05, B.z); g.rotation.set(0, B.a - PI / 2, Math.sin(T * .9) * .02 - tl * .03); return}
        if (inn) {inn = false; o.bolt.visible = true} g.visible = !!home && !o.town() && Math.hypot(cp.x - home.x, cp.z - home.z) < 130; if (!g.visible) return; s.prop.rotation.x += dt * .8; g.position.set(home.x, SEA + .12 + Math.sin(T * .9) * .06, home.z); g.rotation.set(Math.sin(T * .7) * .03, home.a, Math.sin(T * .8) * .02)},
      tap(ray) {if (!home || !g.visible) return false; const p = new THREE.Vector3(home.x, SEA + .4, home.z), t = p.clone().sub(ray.origin).dot(ray.direction); if (t < 0 || t > 70 || ray.distanceToPoint(p) > 1.9) return false; o.dive(); return true}, get home() {return home}, g}}});
  /* more gifts */
  const G = {L, get(k) {const q = L.find(q => q.k === k); return q && q.on}, async check() {for (const q of L) if (!q.on && !q.w && has(q.k)) {q.w = q.make().then(v => {q.on = v}).catch(e => {console.warn('gift', q.k, e.message)})} await Promise.all(L.map(q => q.w))},
    wall: (x, z) => L.some(q => q.on && q.on.wall && q.on.wall(x, z)), tap: ray => L.some(q => q.on && q.on.tap && q.on.tap(ray)),
    step(dt, T, day, cp) {if (T > chk) {chk = T + 1; G.check()} cur = null; const free = o.free() && !o.town(); for (const q of L) if (q.on) {q.on.step(dt, T, day, cp, free); if (free && q.on.near && q.on.near(B.x, B.z)) cur = q.on} const show = !!cur && $('#bPark').hidden && $('#bScope').hidden; btn.hidden = !show; if (show) {const t = cur.label(); if (btn.textContent !== t) btn.textContent = t; for (const b of ['#bJeep', '#bDive', '#bTuk', '#bTrain', '#bFly']) $(b).hidden = true}}};
  btn.onclick = () => {Sound.start(); if (cur) cur.go()}; return G}
