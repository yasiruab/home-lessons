// The animals' island. Dec 26: the blocks have their own land now (town.js), so the middle is a natural meadow with paths and groves.
// PLAIN and POND are the block grid of Block Town; here PLAIN only says where the meadow is.
// x runs east, z runs south, y is up. The sea is at SEA.
import * as THREE from 'three';
export const SEA = -.55;
export const PLAIN = {x0: -18, x1: 106, z0: -11, z1: 32};            // the block grid (x1 and z1 are the far edges)
export const POND = {x0: 2, x1: 11, z0: 2, z1: 9, y: -.14};           // the pond under the sail boat
export const LAKE = {x: 30, z: 52, rx: 17, rz: 9.5, y: -.22};
export const HOMES = {farm: [-37, 8, 14], rain: [-26, -38, 19], mount: [14, -45, 16], snow: [47, -51, 17], forest: [76, -37, 13], savanna: [107, -31, 19], desert: [126, 11, 13], outback: [92, 49, 15], garden: [-8, 47, 13], dino: [60, 121, 40]};
// Dino Valley: a second piece of land in the south, joined to the island, with its own lagoon and a smoking volcano
export const VAL = {x: 62, z: 134, a: 62, b: 53}, LAG = {x: 33, z: 146, rx: 19, rz: 12.5, y: -.22}, VOLC = {x: 97, z: 154, r: 23};
const C0 = {x: 43, z: 3, a: 106, b: 78};
const sm = (a, b, x) => {const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)};
const G = (x, z, cx, cz, s) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * s * s));
export const shoreA = (x, z) => {const u = (x - C0.x) / C0.a, v = (z - C0.z) / C0.b, th = Math.atan2(v, u), e = Math.hypot(u, v) * (1 + .045 * Math.sin(3 * th + .6) + .03 * Math.sin(5 * th + 2) + .018 * Math.sin(9 * th)); return (1 - e) * 84};   // > 0 on the first island
export const shoreB = (x, z) => {const u = (x - VAL.x) / VAL.a, v = (z - VAL.z) / VAL.b, th = Math.atan2(v, u), e = Math.hypot(u, v) * (1 + .04 * Math.sin(3 * th + 2) + .03 * Math.sin(5 * th + .4) + .016 * Math.sin(11 * th)); return (1 - e) * 56};   // > 0 in Dino Valley
export const shoreD = (x, z) => {const a = shoreA(x, z); if (z < 60) return a; const b = shoreB(x, z), k = 15, h = Math.max(0, k - Math.abs(a - b)); return Math.max(a, b) + h * h / (4 * k)};   // > 0 on land
export function shorePoint(th, d) {let lo = 0, hi = 2; for (let i = 0; i < 30; i++) {const m = (lo + hi) / 2; shoreA(C0.x + Math.cos(th) * C0.a * m, C0.z + Math.sin(th) * C0.b * m) > d ? lo = m : hi = m} return {x: C0.x + Math.cos(th) * C0.a * lo, z: C0.z + Math.sin(th) * C0.b * lo}}
export function shorePointB(th, d) {let lo = 0, hi = 2; for (let i = 0; i < 30; i++) {const m = (lo + hi) / 2; shoreB(VAL.x + Math.cos(th) * VAL.a * m, VAL.z + Math.sin(th) * VAL.b * m) > d ? lo = m : hi = m} return {x: VAL.x + Math.cos(th) * VAL.a * lo, z: VAL.z + Math.sin(th) * VAL.b * lo}}
export const plainD = (x, z) => Math.max(PLAIN.x0 - x, x - PLAIN.x1, PLAIN.z0 - z, z - PLAIN.z1);
export const pondD = (x, z) => Math.max(POND.x0 - x, x - POND.x1, POND.z0 - z, z - POND.z1);
export const lakeE = (x, z) => {const u = (x - LAKE.x) / LAKE.rx, v = (z - LAKE.z) / LAKE.rz, t = Math.atan2(v, u); return Math.hypot(u, v) * (1 + .07 * Math.sin(3 * t + 1) + .04 * Math.sin(5 * t))};
export const lagE = (x, z) => {const u = (x - LAG.x) / LAG.rx, v = (z - LAG.z) / LAG.rz, t = Math.atan2(v, u); return Math.hypot(u, v) * (1 + .08 * Math.sin(3 * t + 2) + .05 * Math.sin(4 * t))}, volcD = (x, z) => Math.hypot(x - VOLC.x, z - VOLC.z);
export const homeD = (h, x, z) => Math.hypot(x - HOMES[h][0], z - HOMES[h][1]) / HOMES[h][2];
// where the Go to buttons put Bolt; trees keep clear of these spots
export const VIEWS = [[1.5, -9], [-29, 8], [-20, -26], [13, -32], [46, -36], [74.5, -25], [101, -20], [115, 11], [91, 40], [29, 39.5], [-7, 37], [-17, 66], [61, 94]];
export const PATHS = [[[-19, 10], [-25, 9], [-33, 8]], [[-14, -12], [-19, -22], [-24, -32]], [[8, -12], [10, -24], [13, -34]], [[40, -12], [43, -26], [46, -38]], [[70, -12], [74, -26]], [[96, -12], [102, -22]], [[107, 12], [118, 11]], [[90, 33], [91, 42]], [[28, 33], [29, 41]], [[-6, 33], [-7, 42], [-14, 58], [-18, 70]]];
// paths across the meadow, joined to the paths outside it, and the path to the bridge to Block Town
export const PATHM = [[[-19, 10], [-10, 12.5], [2, 13.5], [16, 13], [30, 15], [46, 12.5], [62, 14.5], [78, 12], [92, 13], [107, 12]], [[-6, 13], [-9, 2], [-14, -12]], [[22, 14], [17, 3], [8, -12]], [[42, 13], [43, 1], [40, -12]], [[70, 13.4], [73, 1], [70, -12]], [[90, 13], [95, 0], [96, -12]], [[85, 12.4], [86, 22], [90, 33]], [[31, 15], [28, 24], [28, 33]], [[-5, 13], [-8, 23], [-6, 33]], [[62, 14.5], [64, 24], [62, 33]], [[-9, 13], [-18, 20], [-32, 23.6], [-46, 24], [-54, 24]]], VILLAGE = {x: 5, z: 3, r: 11.5};
// the open lawn for the fun park: 0 in the middle, 1 at its edge
export const LAWN = {x: 57.5, z: -.5, rx: 13.5, rz: 11.8}, lawnD = (x, z) => Math.hypot((x - LAWN.x) / LAWN.rx, (z - LAWN.z) / LAWN.rz);
const segD = (px, pz, a, b) => {const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(px - a[0] - t * dx, pz - a[1] - t * dz)};
const PATHV = [[62, 33], [64, 50], [61, 68], [60, 84], [61, 98], [59, 110]];
export const pathV = (x, z) => {let d = 99; for (let i = 1; i < PATHV.length; i++) d = Math.min(d, segD(x, z, PATHV[i - 1], PATHV[i])); return d};
export const pathA = (x, z) => {let d = 99; for (const p of PATHS) for (let i = 1; i < p.length; i++) d = Math.min(d, segD(x, z, p[i - 1], p[i])); return d};
export const pathM = (x, z) => {if (z < -14 || z > 35 || x < -57) return 99; let d = 99; for (const p of PATHM) for (let i = 1; i < p.length; i++) d = Math.min(d, segD(x, z, p[i - 1], p[i])); const v = Math.max(Math.abs(x - 5) - 2.6, Math.abs(z - 9) - 4.2); return Math.min(d, Math.max(0, v) + (v > 0 ? .6 : 0))};   // with the square in front of the bakery
export const pathD = (x, z) => Math.min(pathM(x, z), x < 90 && x > 30 && z > 30 ? Math.min(pathA(x, z), pathV(x, z)) : pathA(x, z));
export function groundY(x, z, old) {
  const pd = plainD(x, z), b = old ? shoreA(x, z) : shoreD(x, z); let h = 0; const val = !old && z > 78;
  if (pd > 0) {const k = sm(0, 9, pd);
    h = k * (.35 + .45 * Math.sin(x * .11 + 1) * Math.cos(z * .13) + .22 * Math.sin(x * .27 + z * .19));
    h += k * (8.5 * G(x, z, 14, -51, 8) + 5 * G(x, z, 27, -54, 6) + 4 * G(x, z, 3, -52, 6) + 6 * G(x, z, 50, -60, 9) + 2 * G(x, z, 60, -48, 6) + 2.2 * G(x, z, -30, -48, 9) + 1.2 * G(x, z, 112, -40, 7) + 1.1 * Math.max(0, Math.sin(x * .38 + z * .12)) * (homeD('desert', x, z) < 1.2 ? 1 : 0));
    h += (.12 - h) * (1 - sm(.55, 1.15, homeD('farm', x, z))) * .85;
    h += (Math.max(0, h * .3) - h) * (1 - sm(1, 3.2, old ? pathA(x, z) : pathD(x, z))) * .7;
    if (val) {const f = sm(80, 96, z), v = volcD(x, z); h *= 1 - .35 * f; h += f * 1.6 * sm(20, 9, b) * sm(3, 10, b) * (.5 + .5 * Math.sin(x * .21 + z * .16)); if (v < 34) {const w = 1 + .1 * Math.sin(Math.atan2(z - VOLC.z, x - VOLC.x) * 7) * sm(3, 9, v); h += Math.max(0, 25 * Math.exp(-v * w / 8.2) - 25 * Math.exp(-34 / 8.2)) ; if (v < 5.2) h -= (5.2 - v) * 3.1}
      const g = lagE(x, z); if (g < 1.5) h += (-3.1 - h) * (1 - sm(.5, 1.32, g))}
    const e = lakeE(x, z); if (e < 1.5) h += (-1.7 - h) * (1 - sm(.5, 1.28, e));
    if (b < 9) {const s = SEA + .75 * sm(-1, 9, b); h = Math.min(h, h * sm(3, 9, b) + s * (1 - sm(3, 9, b)))}
    if (b < 0) h = Math.min(h, SEA - Math.min(7, -b * .42))}
  else {const k = sm(0, 7, -pd) * sm(6, 15, Math.hypot(x - VILLAGE.x, z - VILLAGE.z)) * (.25 + .75 * sm(1, 5, pathM(x, z))) * sm(.85, 1.3, lawnD(x, z)); h = k * (.22 + .30 * Math.sin(x * .13 + 1) * Math.cos(z * .17 + .6) + .13 * Math.sin(x * .31 + z * .23))}
  return h}
export const water = (x, z) => z > 100 && lagE(x, z) < 1.18 && groundY(x, z) < LAG.y ? LAG.y : lakeE(x, z) < 1.12 && groundY(x, z) < LAKE.y ? LAKE.y : shoreD(x, z) < 2 && groundY(x, z) < SEA ? SEA : null;   // water level here, or null on dry land
export const dry = (x, z, m = .12, old) => {const h = groundY(x, z, old); return lakeE(x, z) > 1.12 && h > SEA + .28 + m && (old ? shoreA(x, z) : shoreD(x, z)) > 2 && (old || z < 100 || lagE(x, z) > 1.2)};
const C = h => new THREE.Color(h), K = {g: C(0x5f9e3a), g2: C(0x7ab54a), plain: C(0x74b848), rain: C(0x3f7f2e), hill: C(0x8aa860), rock: C(0x8d8a80), snow: C(0xf4f8fc), sav: C(0xc4a95a), sav2: C(0xa89a4a), des: C(0xe3bf82), out: C(0xc9743f), sand: C(0xf0dcaa), wet: C(0xcdb27e), path: C(0xc9a878), farm: C(0x7fb552), sea1: C(0x8fd0bf), sea2: C(0x14607f), mud: C(0x6f7a52), forest: C(0x55803a), val: C(0x5a8a35), val2: C(0x8a8a48), earth: C(0x8a7048), lava: C(0xff6a1a), basalt: C(0x4d4640)};
export function groundColor(x, z, h, slope) {const c = K.g.clone().lerp(K.g2, .5 + .5 * Math.sin(x * .33 + Math.cos(z * .21) * 2) * Math.sin(z * .29)), m = (k, d, w = 1, a = .72, b = 1.12) => c.lerp(K[k], (1 - sm(a, b, d)) * w), n = Math.sin(x * 1.1) * Math.cos(z * 1.3) * .06;
  m('rain', homeD('rain', x, z) + n, .9); m('forest', homeD('forest', x, z) + n, .9); m('hill', homeD('mount', x, z) + n, .7); m('farm', homeD('farm', x, z) + n, .6); m('sav', homeD('savanna', x, z) + n * 2, .9); m('des', homeD('desert', x, z) + n, 1, .8, 1.2); m('out', homeD('outback', x, z) + n * 2, .85);
  c.lerp(K.plain, 1 - sm(-1, 2, plainD(x, z))); if (h > 3) c.lerp(K.rock, sm(.35, .75, slope) * .9); c.lerp(K.rock, sm(5.5, 7.5, h) * .6);
  c.lerp(K.snow, Math.max((1 - sm(.78, 1.1, homeD('snow', x, z) + n * 2)), sm(6.6, 7.6, h + n * 6)) * (1 - sm(.6, 1, slope) * .4));
  c.lerp(K.path, (1 - sm(.8, 1.7, pathD(x, z) + n * 5)) * .9);
  const b = shoreD(x, z); if (homeD('snow', x, z) > 1.05) c.lerp(K.sand, 1 - sm(4, 8, b)); if (h < SEA + .35 && lakeE(x, z) > 1.5) c.lerp(K.wet, sm(SEA + .35, SEA, h)); if (h < SEA && b < 1) c.lerp(K.sea1, sm(0, -1.2, h - SEA)).lerp(K.sea2, sm(-1, -5, h - SEA));
  if (z > 78) {const f = sm(80, 96, z) * sm(3, 9, b), g = lagE(x, z), v = volcD(x, z) + n * 14; const q = c.clone(); if (h > SEA + .3) {q.copy(K.val).lerp(K.val2, .35 * (.5 + .5 * Math.sin(x * .19 + Math.sin(z * .23) * 2))).lerp(K.earth, .55 * sm(.35, .8, .5 + .5 * Math.sin(x * .31 + 2) * Math.sin(z * .27 + x * .08))).lerp(K.path, (1 - sm(.8, 1.7, pathV(x, z) + n * 5)) * .9).lerp(K.mud, sm(1.55, 1.15, g) * .8).lerp(K.basalt, sm(25, 14, v)).lerp(K.lava, sm(3.4, 1.6, v))} c.lerp(q, f)}
  const e = lakeE(x, z); if (e < 1.25) c.lerp(K.mud, sm(1.22, .98, e));
  return c}
export const NOISE = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}\n`;
export function makeGround(valley = true) {const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({vertexColors: true, roughness: 1});
  mat.onBeforeCompile = s => {s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;');
    s.fragmentShader = 'varying vec3 vW;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      {float d=length(vViewPosition);float near=clamp(1.4-d*.022,0.,1.);float a=n2(vW.xz*.55),b=n2(vW.xz*3.1+7.),c=n2(vW.xz*vec2(17.,23.)),e=n2(vW.xz*vec2(41.,37.));float green=clamp((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*7.,0.,1.);
      diffuseColor.rgb*=.86+.2*a+.12*b;diffuseColor.rgb*=1.+near*((c-.5)*.34+(e-.5)*.3);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.18,1.06,.72),green*smoothstep(.55,.85,n2(vW.xz*.21+3.))*.55);}`)};
  // tiles, so only the ones in view are drawn; finer near the pond and lake
  const X0 = -84, X1 = 170, Z0 = -96, Z1 = 102, T = 32, S = 1; const spots = []; for (let tx = X0; tx < X1; tx += T) for (let tz = Z0; tz < Z1; tz += T) spots.push([tx, tz]); if (valley) for (let tx = -20; tx < 140; tx += T) for (let tz = 128; tz < 220; tz += T) spots.push([tx, tz]);
  for (const [tx, tz] of spots) {
    const n = T / S, pos = new Float32Array((n + 1) ** 2 * 3), nor = new Float32Array(pos.length), col = new Float32Array(pos.length), idx = []; let i = 0;
    for (let a = 0; a <= n; a++) for (let b = 0; b <= n; b++, i += 3) {const x = tx + b * S, z = tz + a * S, h = groundY(x, z), e = .35, dx = (groundY(x + e, z) - groundY(x - e, z)) / (2 * e), dz = (groundY(x, z + e) - groundY(x, z - e)) / (2 * e), l = Math.hypot(dx, 1, dz); pos.set([x, h, z], i); nor.set([-dx / l, 1 / l, -dz / l], i); const c = groundColor(x, z, h, Math.hypot(dx, dz)); col.set([c.r, c.g, c.b], i)}
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {const p = a * (n + 1) + b, q = p + n + 1; idx.push(p, q, p + 1, p + 1, q, q + 1)}
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeBoundingSphere(); const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; g.add(m)}
  const deep = new THREE.Mesh(new THREE.RingGeometry(60, 700, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: K.sea2, roughness: 1})); deep.position.set(43, SEA - 7.05, 3); g.add(deep); return g}
