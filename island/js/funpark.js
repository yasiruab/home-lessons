// His fun park from the Animal Survey lesson, on the lawn in the middle of the island. Bolt can ride all five rides, animals ride with him, and at night the lamps shine.
import * as THREE from 'three';
import {groundY, LAWN} from './terrain.js';
import {Sound} from './sound.js';
import {load, instance} from './creatures.js';
import {makeToon} from './toons.js';
import {makePark, RIDES} from '../../survey/js/park.js';
import {fuse, part, cyl, rb} from '../../survey/js/land.js';
const PI = Math.PI, K = .9;
// where each ride stands, its walls (round: r, or a box: w, d) and how the camera looks at Bolt on it
const AT = {wheel: {x: .6, z: -7.2, w: 3.5, d: 1.9, e: '🎡', cam: [.35, .16, 17]}, slide: {x: -7.6, z: -5.0, w: 5.3, d: 1.5, e: '🛝', cam: [.5, .34, 13]}, tramp: {x: -8.0, z: 4.4, r: 2.55, e: '🤸', cam: [.3, .24, 12]}, merry: {x: .6, z: 2.2, r: 3.35, e: '🎠', cam: [.45, .26, 12]}, boat: {x: 8.6, z: -1.2, w: 2.6, d: 1.75, e: '⛵', cam: [-.1, .22, 13]}};
const CREW = {tramp: ['bunny'], slide: ['monkey'], merry: ['panda', 'kitten'], boat: ['koala'], wheel: ['hedgehog', 'puppy']};
const SAY = {tramp: 'Boing! Boing! Boing!', slide: 'Wheee! Down we go!', merry: 'Round and round we go!', boat: 'Ahoy! We swing like a ship!', wheel: 'Wow! I can see the whole island!'};
export function makeFunPark({scene, B, CAM, tip, fire, busy}) {
  const G = new THREE.Group(), y0 = groundY(LAWN.x, LAWN.z) + .02; G.position.set(LAWN.x, y0, LAWN.z); G.scale.setScalar(K); scene.add(G);
  const S = {scene: G, ons: [], T: 0, puff() {}, show(A, v = true) {A.I.g.visible = v}, tween: () => Promise.resolve(), pet: null}, H = makePark(S), L = H.list; H.show(5);
  for (const r of L) {const a = AT[r.k]; r.g.position.set(a.x / K, 0, a.z / K); r.nm = RIDES.find(q => q.k === r.k).n; r.e = a.e; r.c = Math.cos(r.a); r.s = Math.sin(r.a)}
  // the sign and a small path to the way in
  H.front(true); for (const o of H.name.parent.children) o.position.z += (7.45 + 10.6 / K); H.name.parent.children.forEach(o => {if (o !== H.name) o.updateMatrix()});
  const wx = (r, u, v) => [LAWN.x + AT[r.k].x + u * r.c + v * r.s, LAWN.z + AT[r.k].z - u * r.s + v * r.c], loc = (r, x, z) => {const dx = x - LAWN.x - AT[r.k].x, dz = z - LAWN.z - AT[r.k].z; return [dx * r.c - dz * r.s, dx * r.s + dz * r.c]};
  // how far a place is from the edge of a ride (below 0: inside)
  const off = (r, x, z) => {const [u, v] = loc(r, x, z), a = AT[r.k]; return a.r ? Math.hypot(u, v) - a.r : Math.max(Math.abs(u) - a.w, Math.abs(v) - a.d)};
  const F = {on: null, ride: null, H, done: new Set(), t: 0, back: null, view: () => [LAWN.x, LAWN.z + 12.6, .1, .2, 11.5],
    wall: (x, z, m = .35) => {if (Math.abs(x - LAWN.x) > 16 || Math.abs(z - LAWN.z) > 15) return false; if (Math.abs(z - LAWN.z - 10.6) < .2 + m && Math.abs(Math.abs(x - LAWN.x) - 3.2) < .2 + m) return true; return L.some(r => off(r, x, z) < m)},
    near(x, z) {if (Math.hypot(x - LAWN.x, z - LAWN.z) > 20) return null; let b = null, d = 2.6; for (const r of L) {const q = off(r, x, z); if (q < d) {d = q; b = r}} return b},
    door: r => {const a = AT[r.k]; return wx(r, r.k === 'slide' ? -1 : 0, (a.r || a.d) + 1.1)},
    pick(ray) {let b = null, d = 60; const v = new THREE.Vector3(); for (const r of L) {const h = r.h * K; for (const k of [.2, .5, .8]) {v.set(LAWN.x + AT[r.k].x, y0 + h * k, LAWN.z + AT[r.k].z); const t = v.clone().sub(ray.origin).dot(ray.direction); if (t > 0 && t < d && ray.distanceToPoint(v) < (r.k === 'wheel' ? 2.6 : 1.9)) {d = t; b = r}}} return b},
    start(k) {const r = H.R[k]; F.on = k; F.ride = r; F.t = 0; F.back = {d: CAM.dist, p: CAM.pitch}; H.front(false); B.target = null; B.v = 0; B.vy = 0; const [y, p, d] = AT[k].cam; Object.assign(CAM, {yaw: y, pitch: p, dist: d * (innerWidth < innerHeight ? 1.3 : 1)}); CAM.d = CAM.dist; F.sit(0, 0); CAM.fx = B.x; CAM.fy = B.y + 1.2; CAM.fz = B.z; Sound.fx('jump'); tip(SAY[k], 4200); Sound.say(SAY[k], .5)},
    stop() {if (!F.on) return; const r = F.ride, [x, z] = F.door(r), one = F.t > 3 && !F.done.has(r.k); if (F.t > 3) F.done.add(r.k); F.on = F.ride = null; H.front(true); Object.assign(B, {x, z, y: groundY(x, z), vy: 0, v: 0, a: 0, target: null, wave: 1.8}); Object.assign(CAM, {dist: F.back.d, pitch: F.back.p, fx: x, fz: z, fy: B.y + 1.2}); CAM.d = CAM.dist;
      if (one && F.done.size < 5) {tip(`You rode the ${r.nm}! ${F.done.size} of 5 rides.`, 4200)} else if (one) {fire(); tip('You rode all 5 rides! You are a Park Star! ⭐', 6000); Sound.say('You rode all five rides! You are a Park Star!')}},
    // Bolt sits on the ride; a jump or a step makes him get off
    sit(dt, T, off) {F.t += dt; const p = F.ride.seat(0); B.x = p.x; B.z = p.z; B.y = p.y; B.a = p.a; B.v = 0; B.vy = 0; B.gnd = true; B.sl = 0; if (off && F.t > .9) F.stop()},
    step(dt, T, day, cam) {const d = Math.hypot(cam.x - LAWN.x, cam.z - LAWN.z), v = d < 105; G.visible = v; if (!v) {crew(false); return} S.T = T; H.lights(1 - day); for (const f of S.ons) f(dt, T); crew(d < 46 || !!F.on, dt, T)}};
  // --- a few animals ride too. They come when Bolt is near, and they are not drawn when he is far away ---
  const pets = {}; let coming = null; const fetchAll = () => coming ||= (async () => {for (const k in CREW) {pets[k] = []; for (const id of CREW[k]) try {const j = await load('t' + id), I = instance(j), A = makeToon(I, 't' + id); I.detail(2); I.g.visible = false; scene.add(I.g); pets[k].push(A)} catch (e) {console.warn(id, e.message)}}})();
  const crew = (on, dt, T) => {if (!on) {if (crew.was) {crew.was = false; for (const k in pets) for (const A of pets[k]) A.I.g.visible = false} return} crew.was = true; fetchAll(); for (const k in pets) pets[k].forEach((A, i) => {const p = H.R[k].seat(i + 1); A.I.g.visible = true; A.x = p.x; A.z = p.z; A.a = p.a; A.v = 0; A.update(Math.min(.1, dt), T, {y: p.y, bolt: {x: p.x + Math.sin(p.a), z: p.z + Math.cos(p.a), v: 0}, reach: 9})})};
  F.pets = pets; return F}
