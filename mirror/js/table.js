// What all parts use: the wooden deck in front of the pool, the big board on it, the friends who watch, and things to tap.
import {fuse, part, rb, box, W, mat, add, V, cyl, ball, GOLD, cl} from './land.js';
import {pick, ease, Sound, THREE} from './kit.js';
const PI = Math.PI, TAU = PI * 2, back = q => 1 + 2.70158 * (q - 1) ** 3 + 1.70158 * (q - 1) ** 2;
export const DY = .42, CY = 2.72, BZ = -1.72, SZ = -1.34;                               // the top of the deck; the middle of the board; the board; where pictures hang
export function makeTable(S, U) {
  const D = new THREE.Group(); S.scene.add(D); {const L = [], c = [0xe2b27a, 0xdba86c, 0xe9bd88]; for (let i = 0; i < 13; i++) L.push(part(rb(13.4, .14, .49, .03, 1), c[Math.abs(i - 6) % 3], 0, DY - .07, -2.95 + i * .5)); D.add(fuse(L, W(0xffffff, {vertexColors: true}))); const F = [part(rb(13.5, .34, .16, .04), 0x845ef7, 0, DY - .20, 3.36), part(rb(13.5, .34, .16, .04), 0x845ef7, 0, DY - .20, -3.28), part(rb(.16, .34, 6.7, .04), 0x845ef7, -6.76, DY - .20, .04), part(rb(.16, .34, 6.7, .04), 0x845ef7, 6.76, DY - .20, .04)], C = [0xffffff, 0xffd43b, 0xff8fb8, 0x66d9e8]; for (let i = -8; i <= 8; i++) F.push(part(cyl(.11, .11, .05, 4).rotateX(PI / 2), C[Math.abs(i) % 4], i * .7875, DY - .20, 3.45)); D.add(fuse(F))}
  // the board: a big frame with a plain panel, so that pictures are easy to see
  const E = new THREE.Group(), pan = mat(0xe7f5ff, {roughness: .9, emissive: 0xe7f5ff, emissiveIntensity: .32}); D.add(E); {const f = 0xffc93c, L = []; for (const s of [-1, 1]) L.push(part(rb(7.9, .22, .24, .09), f, 0, CY + s * 2.12, BZ), part(rb(.22, 4.44, .24, .09), f, s * 3.84, CY, BZ), part(rb(.20, 4.9, .18, .06), 0xb9793f, s * 2.9, 2.55, BZ - .30, .09), part(ball(.20, 14), 0x845ef7, s * 3.84, CY + 2.12, BZ)); E.add(fuse(L)); const p = add(E, rb(7.6, 4.2, .10, .04, 1), pan, 0, CY, BZ - .02); p.castShadow = false}
  let ox = 0, crowd = [], things = [];
  const T = {D, E, DY, CY, SZ, pan, get ox() {return ox}, get crowd() {return crowd}, get things() {return things},
    view(o = {}, now) {const tall = innerWidth < innerHeight, small = innerWidth < 900; S.view({x: ox + (o.dx || 0), y: 2.30, z: -.3, pit: .17, w: tall ? 9.4 : small ? 13.0 : 14.2, h: 5.5, ...o}, now)},
    board(on = true, c = 0xd6efff) {E.visible = on; pan.color.setHex(c); pan.emissive.setHex(c)},
    corner() {S.put(ox - 5.6, .75, .55)},
    groups: [], place(x = 0) {ox = x; D.position.set(x, 0, 0); T.groups.forEach(g => {g.position.x = x}); S.deck = {x, z: 0, w: 6.8, d: 3.4, y: DY}},
    // things that belong to one question
    put(o, x = 0, y = 0, z = 0) {o.position.set(x, y, z); S.scene.add(o); things.push(o); return o}, drop(o) {S.scene.remove(o); things = things.filter(q => q !== o)}, clear() {S.untag(); S.unring(); things.forEach(o => S.scene.remove(o)); things = []},
    async pop(o, s = 1, d = 0, t = .42) {const k = Array.isArray(s) ? s : [s, s, s]; o.scale.setScalar(.001); await S.wait(d); Sound.fx('jump'); await S.tween(t, q => {const e = Math.max(.001, back(q)); o.scale.set(k[0] * e, k[1] * e, k[2] * e)})},
    hop(o, h = .5, t = .45) {const y = o.position.y; return S.tween(t, k => {o.position.y = y + Math.sin(k * PI) * h})}, shake(o, t = .5) {const x = o.position.x; return S.tween(t, k => {o.position.x = x + Math.sin(k * 34) * .09 * (1 - k)})},
    move(o, to, t = .6, h = 0) {const p = o.position.clone(); return S.tween(t, k => {const e = ease(k); o.position.set(p.x + ((to.x ?? p.x) - p.x) * e, p.y + ((to.y ?? p.y) - p.y) * e + Math.sin(k * PI) * h, p.z + ((to.z ?? p.z) - p.z) * e)})},
    // which one did he tap? L: things with a place in the picture; userData.h is half their size
    tap(L, r = 1) {return S.hold(ok => {S.tapF = (x, y) => {let b = null, bd = 1e9; for (const o of L) {const p = o.getWorldPosition(V(0, 0, 0)), h = o.userData.h || .7, a = S.screen(p.x, p.y, p.z), e = S.screen(p.x, p.y + h, p.z), R = Math.max(34, Math.hypot(a[0] - e[0], a[1] - e[1]) * 1.25 * r), d = Math.hypot(a[0] - x, a[1] - y) / R; if (d < 1 && d < bd) {bd = d; b = o}} if (b) {Sound.start(); S.tapF = null; ok(b)}}})},
    // where the finger is, on an upright plane at depth z
    at(x, y, z = SZ) {const r = S.ray(x, y).ray, t = (z - r.origin.z) / r.direction.z; return [r.origin.x + r.direction.x * t - ox, r.origin.y + r.direction.y * t]},
    // two friends watch from the sides of the deck
    async guests(L, quick) {const at = [[5.35, -.35, -.35], [-4.9, -1.9, .35], [4.9, -2.2, -.3]]; for (const A of crowd) S.show(A, false); crowd = []; for (let i = 0; i < Math.min(L.length, at.length); i++) {const A = await S.pet(L[i]), [x, z, a] = at[i]; A.glad = true; A.yf = null; crowd.push(A); S.set(A, ox + x, z, a); if (!quick) S.puff(ox + x, DY + .2, z, 6)}},
    empty() {for (const A of crowd) {S.show(A, false); A.glad = false} crowd = []},
    glad() {if (crowd.length) S.cry(pick(crowd), .5); S.B.cheer = 1.6}
  }; T.place(0); D.visible = false; return T}
// a line of dashes: the line of symmetry. dir 'v' goes up and down, 'h' goes side to side
export function dashes(dir, len, c = 0xe8590c, w = .09) {const n = Math.round(len / .36), L = []; for (let i = 0; i < n; i++) {const u = (i - (n - 1) / 2) * .36; L.push(part(dir === 'v' ? rb(w, .22, .05, .02, 1) : rb(.22, w, .05, .02, 1), c, dir === 'v' ? 0 : u, dir === 'v' ? u : 0, 0))} const g = new THREE.Group(), o = fuse(L, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .5, emissive: c, emissiveIntensity: .35})); o.castShadow = false; g.add(o); return g}
