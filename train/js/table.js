// What all parts use: the wooden deck beside the railway, the friends who watch, things to tap, and turning a shape with a finger.
import {fuse, part, rb, box, W, mat, add, V, board, cl} from './land.js';
import {makeSolid, SOLIDS, pts, plateGeo} from './solids.js';
import {pick, Sound, THREE} from './kit.js';
const PI = Math.PI, back = q => 1 + 2.70158 * (q - 1) ** 3 + 1.70158 * (q - 1) ** 2;
export const DY = .42;                                                               // the top of the deck
export function makeTable(S, U) {
  const D = new THREE.Group(); S.scene.add(D); {const L = [], c = [0xe2b27a, 0xdba86c, 0xe9bd88]; for (let i = 0; i < 13; i++) L.push(part(rb(13.4, .14, .49, .03, 1), c[i % 3], 0, DY - .07, -2.95 + i * .5)); D.add(fuse(L, W(0xffffff, {vertexColors: true}))); const F = [part(rb(13.5, .34, .16, .04), 0x1c7ed6, 0, DY - .20, 3.36), part(rb(13.5, .34, .16, .04), 0x1c7ed6, 0, DY - .20, -3.28), part(rb(.16, .34, 6.7, .04), 0x1c7ed6, -6.76, DY - .20, .04), part(rb(.16, .34, 6.7, .04), 0x1c7ed6, 6.76, DY - .20, .04)], K = ['triangle', 'square', 'pentagon', 'hexagon', 'circle'], C = [0xffd43b, 0xff8787, 0x8ce99a, 0xffffff, 0xffa94d]; for (let i = 0; i < 17; i++) F.push(part(plateGeo(pts(K[i % 5], .125), .04), C[(i * 2) % 5], -6.3 + i * .7875, DY - .20, 3.45)); D.add(fuse(F))}
  let ox = 0, crowd = [], things = [];
  const T = {D, DY, get ox() {return ox}, get crowd() {return crowd}, get things() {return things},
    view(o = {}, now) {const tall = innerWidth < innerHeight, small = innerWidth < 900; S.view({x: ox + (o.dx || 0), y: 2.12, z: -.3, pit: .26, w: tall ? 11.4 : small ? 13.2 : 14.2, h: 5.6, ...o}, now)},
    corner() {S.put(ox - 5.75, .75, .55)},
    groups: [], place(x = 0) {ox = x; D.position.set(x, 0, 0); T.groups.forEach(g => {g.position.x = x}); S.deck = {x, z: 0, w: 6.8, d: 3.4, y: DY}},
    // things that belong to one question
    put(o, x, y, z, a = 0) {o.position.set(ox + x, DY + y, z); o.rotation.y = a; S.scene.add(o); things.push(o); return o}, drop(o) {S.scene.remove(o); things = things.filter(q => q !== o)}, clear() {S.untag(); S.unring(); things.forEach(o => S.scene.remove(o)); things = []},
    // it pops up
    async pop(o, s = 1, d = 0, t = .42) {o.scale.setScalar(.001); await S.wait(d); Sound.fx('jump'); await S.tween(t, q => o.scale.setScalar(Math.max(.001, s * back(q))))},
    // from where it is now to a new place, in a bow
    fly(o, to, t = .6, h = .8, d = 0) {const p = o.position.clone(), r = [o.rotation.x, o.rotation.y, o.rotation.z], s = o.scale.x; return S.wait(d).then(() => S.tween(t, k => {const e = k * k * (3 - 2 * k); o.position.set(p.x + ((to.x ?? p.x) - p.x) * e, p.y + ((to.y ?? p.y) - p.y) * e + Math.sin(k * PI) * h, p.z + ((to.z ?? p.z) - p.z) * e); o.rotation.set(r[0] + ((to.rx ?? r[0]) - r[0]) * e, r[1] + ((to.ry ?? r[1]) - r[1]) * e, r[2] + ((to.rz ?? r[2]) - r[2]) * e); if (to.s) o.scale.setScalar(s + (to.s - s) * e)}))},
    hop(o, h = .5, t = .45) {const y = o.position.y; return S.tween(t, k => {o.position.y = y + Math.sin(k * PI) * h})}, shake(o, t = .5) {const x = o.position.x; return S.tween(t, k => {o.position.x = x + Math.sin(k * 34) * .09 * (1 - k)})},
    // solids in a row on the deck, to choose from
    async row(L, o = {}) {const n = L.length, w = o.w || Math.min(2.5, 9.4 / n), s = o.s || Math.min(1.25, w * .56), out = L.map((k, i) => {const g = T.put(makeSolid(k, {c: o.c && o.c[i]}), (o.x || 0) + (i - (n - 1) / 2) * w, SOLIDS[k].low * s + (o.y || 0), o.z ?? .9, o.a ? o.a[i] : .55 + (i % 3 - 1) * .25); g.userData.k = k; return g}); if (o.quick) out.forEach(g => g.scale.setScalar(s)); else await Promise.all(out.map((g, i) => T.pop(g, s, i * .12 + (o.d || 0)))); return out},
    // which one did he tap? L: things with a place in the picture
    tap(L, r = 1) {return S.hold(ok => {S.tapF = (x, y) => {let b = null, bd = 1e9; for (const o of L) {const g = o.o || o, p = g.getWorldPosition(V(0, 0, 0)), h = o.h || g.userData.h || .6 * g.scale.x, a = S.screen(p.x, p.y, p.z), e = S.screen(p.x, p.y + h, p.z), R = Math.max(34, Math.hypot(a[0] - e[0], a[1] - e[1]) * 1.25 * r), d = Math.hypot(a[0] - x, a[1] - y) / R; if (d < 1 && d < bd) {bd = d; b = o}} if (b) {S.tapF = null; ok(b)}}})},
    glow(o, on = true) {o.traverse(m => {if (m.isMesh && m.material.emissive) {if (on) {m.userData.m0 ??= m.material; m.material = m.userData.m0.clone(); m.material.emissive.setHex(0xff922b); m.material.emissiveIntensity = .55} else if (m.userData.m0) m.material = m.userData.m0}})},
    // two friends watch from the back of the deck
    async guests(L, quick) {const at = [[5.55, -.55, -.35], [-4.55, -2.35, .25], [4.35, -2.4, -.2]]; for (const A of crowd) S.show(A, false); crowd = []; for (let i = 0; i < Math.min(L.length, at.length); i++) {const A = await S.pet(L[i]), [x, z, a] = at[i]; A.glad = true; crowd.push(A); S.set(A, ox + x, z, a); if (!quick) S.puff(ox + x, DY + .2, z, 6)}},
    empty() {for (const A of crowd) {S.show(A, false); A.glad = false} crowd = []},
    glad() {if (crowd.length) S.cry(pick(crowd), .5); S.B.cheer = 1.6},
    // turn a shape with the finger: o gets a turn, up() is called for a short touch
    spin(o, touch) {let l = null, m = 0, vx = 0; const q = new THREE.Quaternion(), X = V(1, 0, 0), Y = V(0, 1, 0); T.turnBy = (a, b) => {o.quaternion.premultiply(q.setFromAxisAngle(Y, a)); o.quaternion.premultiply(q.setFromAxisAngle(X, b))}; S.dragF = (k, x, y) => {if (k === 'down') {l = [x, y]; m = 0; vx = 0; T.held = true; return true} if (!l) return true; if (k === 'move') {const dx = x - l[0], dy = y - l[1]; m += Math.hypot(dx, dy); if (m > 7) {T.turnBy(dx * .0105, dy * .0105); T.turned = (T.turned || 0) + Math.hypot(dx, dy)} l = [x, y]; return true} T.held = false; if (m <= 9 && touch) touch(x, y); l = null; return true}},
    unspin() {S.dragF = null; T.held = false},
    // buttons that turn it, for a computer without a touch screen
    turnKeys() {const w = document.createElement('div'); w.className = 'turns'; for (const [t, a, b, l] of [['⟲', -.62, 0, 'turn left'], ['⤒', 0, .62, 'tip it'], ['⟳', .62, 0, 'turn right']]) w.append(U.btn(t, 'trn', () => {Sound.start(); Sound.fx('step'); T.turned = (T.turned || 0) + 80; let u = 0; S.tween(.32, k => {T.turnBy(a * (k - u), b * (k - u)); u = k}).catch(() => {})}, l)); return w}
  }; T.place(0); D.visible = false; return T}
