// The music boxes Rivithma wins with her missions (five new lesson steps for each). Used by the mission page and by the bakery.
// Every box has its own colour, dancer and tune; after eight boxes they are mixed in a new way, so no two of the first 64 are the same.
import {THREE, mesh} from './common.js';
import {G, S as Sph, C as Cyl, lathe, rbox, heartGeo, surf, paint, gold, glow} from './kit.js';
import {bloom} from './sweets.js';
import {makeCast, makeSprinkles, GUESTS} from './cast.js';
import {FIT0} from './cloth.js';
const PI = Math.PI, TAU = PI * 2;
/* name, main colour, light colour, roses, flowers on the front */
export const THEME = [['Pink', 0xff8fbb, 0xffd3e4, [0xff5f9e, 0xffb3d0, 0xffffff]], ['Lilac', 0xb79bf5, 0xe9e0ff, [0x8d6bff, 0xd8c8ff, 0xffffff]], ['Mint', 0x6fdcb8, 0xd6f7ea, [0x2fb38a, 0xb8f2dc, 0xffffff]], ['Sky blue', 0x7cc7ff, 0xdcefff, [0x3f9be8, 0xbfe4ff, 0xffffff]], ['Sunshine', 0xffd45e, 0xfff3c4, [0xff9f2e, 0xffe9a0, 0xffffff]], ['Peach', 0xffab86, 0xffe4d6, [0xff7a4a, 0xffd0b8, 0xffffff]], ['Cherry', 0xea5a7c, 0xffd0da, [0xc8264c, 0xffa3b6, 0xffffff]], ['Snow white', 0xfff4fa, 0xffe3ef, [0xff8fbb, 0xffe08a, 0xffffff]]];
const fit = o => () => makeSprinkles({...FIT0, hat: 'none', shoes: 'bal', ...o}), guest = (n, o) => () => {const g = GUESTS.find(q => q[1] === n); return makeCast(n, {...g[2], ...o})};
export const DANCER = [['Sprinkles', fit({style: 'tutu', sc: 'rose', bow: 'big'})], ['Bella Bunny', guest('bunny')], ['Luna Unicorn', guest('unicorn')], ['Fairy Sprinkles', fit({style: 'fairy', c1: 'lilac', hat: 'petals', bow: 'none', back: 'flit', sc: 'lilac'})], ['Daisy Dog', guest('puppy')], ['Kiki Koala', guest('koala')], ['Fifi Fox', guest('fox')], ['Princess Sprinkles', fit({style: 'ball', c1: 'sky', hat: 'tiara', bow: 'none', shoes: 'glass'})]];
/* The tunes are old and free for everyone: only the first bars, made simple. [note, how long in beats]; 0 is a rest. Then the low notes, one for each bar. */
const T = [
  ['Dance of the Sugar Plum Fairy', 'Pyotr Tchaikovsky', .24, null, [[79, 1], [76, 1], [79, 2], [78, 2], [75, 2], [76, 2], [74, 1], [74, 1], [74, 2], [73, 1], [73, 1], [73, 2], [72, 1], [72, 1], [72, 2], [71, 1], [76, 1], [72, 1], [76, 1], [71, 3]], 2, [52, 59, 51, 59, 52, 59, 50, 57, 49, 57, 48, 55, 47, 54]],
  ['Twinkle, Twinkle, Little Star', '', .42, null, [[72, 1], [72, 1], [79, 1], [79, 1], [81, 1], [81, 1], [79, 2], [77, 1], [77, 1], [76, 1], [76, 1], [74, 1], [74, 1], [72, 2]], 2, [48, 52, 53, 52, 53, 48, 55, 48]],
  ['Ode to Joy', 'Ludwig van Beethoven', .36, null, [[76, 1], [76, 1], [77, 1], [79, 1], [79, 1], [77, 1], [76, 1], [74, 1], [72, 1], [72, 1], [74, 1], [76, 1], [76, 1.5], [74, .5], [74, 2], [76, 1], [76, 1], [77, 1], [79, 1], [79, 1], [77, 1], [76, 1], [74, 1], [72, 1], [72, 1], [74, 1], [76, 1], [74, 1.5], [72, .5], [72, 2]], 4, [48, 55, 48, 55, 48, 55, 48, 48]],
  ['Swan Lake', 'Pyotr Tchaikovsky', .30, null, [[76, 4], [69, 1], [71, 1], [72, 1], [74, 1], [76, 3], [72, 1], [76, 3], [72, 1], [76, 3], [69, 1], [72, 1], [69, 1], [65, 1], [72, 1], [69, 4]], 4, [45, 52, 45, 45, 41, 41, 45]],
  ['Spring', 'Antonio Vivaldi', .26, null, [[76, 2], [80, 2], [80, 2], [80, 2], [78, 1], [76, 1], [83, 6], [83, 1], [81, 1], [80, 2], [80, 2], [80, 2], [78, 1], [76, 1], [83, 6]], 4, [52, 52, 52, 56, 52, 52, 52, 56]],
  ['Lullaby', 'Johannes Brahms', .34, null, [[76, 1], [76, 1], [79, 4], [76, 1], [76, 1], [79, 4], [76, 1], [79, 1], [84, 2], [83, 2], [81, 2], [81, 2], [79, 2], [74, 1], [76, 1], [77, 4]], 6, [48, 48, 48, 53, 55, 55]],
  ['Für Elise', 'Ludwig van Beethoven', .25, null, [[76, 1], [75, 1], [76, 1], [75, 1], [76, 1], [71, 1], [74, 1], [72, 1], [69, 3], [60, 1], [64, 1], [69, 1], [71, 3], [64, 1], [68, 1], [71, 1], [72, 3]], 6, [0, 45, 40, 45, 45]],
  ['The Blue Danube', 'Johann Strauss', .36, null, [[74, 1], [74, 1], [78, 1], [81, 1], [81, 2], [93, 1], [93, 2], [90, 1], [90, 2], [74, 1], [74, 1], [78, 1], [81, 1], [81, 2], [93, 1], [93, 2], [91, 1], [91, 2]], 3, [0, 50, 50, 54, 50, 50, 50, 57]]];
export const TUNES = T.map(([n, by, u, , N, bar, B]) => {const L = []; let t = 0; for (const [m, d] of N) {if (m) L.push([m, t * u, Math.min(1.5, .55 + d * u * .8), .17]); t += d} const len = t * u; B.forEach((m, i) => {if (m && i * bar * u < len) L.push([m + 12, i * bar * u, .8, .05])}); L.sort((a, b) => a[1] - b[1]); return {n, by, L, len: len + 1.1}});
export const which = i => {const k = Math.floor(i / 8); return [i % 8, (i + 3 * k) % 8, (i + 5 * k) % 8]};
export const about = i => {const [c, d, t] = which(i); return {n: `${THEME[c][0]} music box`, who: DANCER[d][0], tune: TUNES[t].n, by: TUNES[t].by}};
export const freq = m => 440 * Math.pow(2, (m - 69) / 12);
/* a clear little bell. tone is the sound maker of the page: tone(frequency, how long, {at, vol}) */
export const ring = (tone, m, at, v, d) => {const f = freq(m); tone(f, d, {at, vol: v}); tone(f * 2.005, d * .6, {at, vol: v * .45}); tone(f * 4.01, d * .25, {at, vol: v * .25})};

export const W = 1.08, D = .86, H = .52, PARTS = ['box', 'lid', 'key', 'stage', 'dance'];
export function makeMusic(i = 0) {
  const [c, d] = which(i), [, c1, c2, rs] = THEME[c], WH = paint(0xffffff, .5), PK = paint(c1, .35), LP = paint(c2, .45), GO = gold(), parts = {}, all = G();
  // 1 the box with hearts
  {const p = parts.box = G(); mesh(p, rbox(W, H, D, .09), PK, 0, H / 2 + .06, 0); mesh(p, rbox(W + .10, .10, D + .10, .05), GO, 0, .06, 0); mesh(p, rbox(W + .06, .07, D + .06, .035), GO, 0, H + .06, 0); mesh(p, rbox(W * .82, H * .56, .05, .07), LP, 0, H / 2 + .05, D / 2); mesh(p, heartGeo(.115, .05), GO, 0, H / 2 + .06, D / 2 + .05); for (const x of [-1, 1]) {mesh(p, Sph(.06, 14, 10), GO, x * W * .44, .02, D * .42); mesh(p, Sph(.06, 14, 10), GO, x * W * .44, .02, -D * .42); for (const q of [-.2, .2]) {const f = bloom([c === 7 ? 0xff8fbb : 0xffffff, 0xffc93c][q > 0 ? 1 : 0], .9); f.position.set(x * .34, H / 2 + .05 + q * .6, D / 2 + .03); f.rotation.x = PI / 2; p.add(f)}}}
  // 2 the lid with a mirror
  {const p = parts.lid = G(), q = G(); p.position.set(0, H + .10, -D / 2 + .03); p.add(q); parts.hinge = q; const L = .98; mesh(q, rbox(W + .04, L, .09, .08), PK, 0, L / 2, 0); mesh(q, rbox(W - .16, L - .18, .03, .07), GO, 0, L / 2, .05); const mr = mesh(q, rbox(W - .24, L - .26, .03, .06), new THREE.MeshStandardMaterial({color: 0xd9f3ff, roughness: .05, metalness: .25, emissive: 0xbfe9ff, emissiveIntensity: .35}), 0, L / 2, .065); mr.castShadow = false; for (const [x, y, r, w] of [[-.22, .56, .75, .10], [-.10, .50, .75, .035]]) {const s = mesh(q, new THREE.PlaneGeometry(w, .46), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .6}), x, y, .088); s.rotation.z = -r; s.castShadow = false} mesh(q, heartGeo(.13, .07), GO, 0, L + .06, .01); for (const x of [-1, 1]) {const f = bloom(rs[0], 1.2); f.position.set(x * .24, L + .01, .05); f.rotation.x = PI / 2; q.add(f)}}
  // 3 the golden key
  {const p = parts.key = G(), q = G(); p.position.set(W / 2 + .05, H / 2 + .06, 0); p.add(q); parts.turn = q; const s = mesh(q, Cyl(.035, .035, .26, 14), GO, .13, 0, 0); s.rotation.z = PI / 2; for (const z of [-1, 1]) {const h = mesh(q, new THREE.TorusGeometry(.10, .032, 10, 24), GO, .29, 0, z * .10); h.rotation.y = PI / 2} mesh(q, Sph(.05, 14, 10), GO, .28, 0, 0)}
  // 4 the stage with roses
  {const p = parts.stage = G(); p.position.y = H + .10; mesh(p, Cyl(.33, .36, .09, 44), WH, 0, .045, .03); const r = mesh(p, new THREE.TorusGeometry(.34, .022, 8, 50), GO, 0, .085, .03); r.rotation.x = PI / 2; for (let k = 0; k < 16; k++) {const a = k / 16 * TAU, f = bloom(rs[k % 3], 1.05); f.position.set(Math.sin(a) * .43, .03, .03 + Math.cos(a) * .36); p.add(f)}}
  // 5 the little dancer
  {const p = parts.dance = G(); p.position.set(0, H + .19, .03); const q = DANCER[d][1](); q.scale.setScalar(.40); p.add(q); parts.cat = q; const h = glow(c2, 1.6, .35); h.position.set(0, .4, -.2); p.add(h); parts.shine = h}
  for (const n of PARTS) all.add(parts[n]); parts.hinge.rotation.x = -.14;
  // T: the time; on: does it play?
  const dance = (dt, T, on) => {const q = parts.cat; parts.dance.rotation.y += dt * (on ? 1.5 : .4); q.pose(T, {}); q.arms[0].rotation.set(0, 0, on ? -2.75 : -.6); q.arms[1].rotation.set(0, 0, on ? 2.75 : .6); if (on) {parts.turn.rotation.x -= dt * 1.6; q.position.y = Math.abs(Math.sin(T * 2.6)) * .03} else q.position.y = 0};
  return {i, all, parts, dance};
}
/* a small one that stands still, for the shelf: everything in one piece, with the colours painted on, so that a full shelf draws fast */
const PAINTED = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .5, side: THREE.DoubleSide});
export function miniMusic(i, k = .34) {
  const m = makeMusic(i), g = m.all, P = [], N = [], K = [], I = [], v = new THREE.Vector3(), nm = new THREE.Matrix3(); m.dance(0, 1.2 + i, false); m.parts.dance.rotation.y = .25; m.parts.shine.removeFromParent(); g.updateMatrixWorld(true);
  g.traverse(o => {if (!o.isMesh) return; let q = o; while (q) {if (!q.visible) return; q = q.parent} const M = o.material, c = M.color, G0 = o.geometry, p = G0.attributes.position, n = G0.attributes.normal; if (M.transparent && M.opacity < .5 || !p || !n) return; nm.getNormalMatrix(o.matrixWorld); const b = P.length / 3; for (let j = 0; j < p.count; j++) {v.fromBufferAttribute(p, j).applyMatrix4(o.matrixWorld); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, j).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); K.push(c.r, c.g, c.b)} const x = G0.index; if (x) for (let j = 0; j < x.count; j++) I.push(b + x.getX(j)); else for (let j = 0; j < p.count; j++) I.push(b + j)});
  const a = new THREE.BufferGeometry(); a.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); a.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); a.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); a.setIndex(I); const r = new THREE.Mesh(a, PAINTED); r.scale.setScalar(k); r.receiveShadow = true; return r;
}
