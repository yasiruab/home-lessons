// What all parts use: the wooden deck, the big paper on its stand, the friends who watch, and things to tap.
import {fuse, part, rb, cyl, box, W, mat, add, V, cl, cv} from './land.js';
import {pick, Sound, THREE} from './kit.js';
import {icoHTML} from './charts.js';
const PI = Math.PI, back = q => 1 + 2.70158 * (q - 1) ** 3 + 1.70158 * (q - 1) ** 2;
export const DY = .42;                                                               // the top of the deck
export function makeTable(S, U) {
  const D = new THREE.Group(); S.scene.add(D); {const L = [], c = [0xe2b27a, 0xdba86c, 0xe9bd88]; for (let i = 0; i < 13; i++) L.push(part(rb(13.4, .14, .49, .03, 1), c[i % 3], 0, DY - .07, -2.95 + i * .5)); D.add(fuse(L, W(0xffffff, {vertexColors: true}))); const F = [], C = [0xffd43b, 0xff6b9d, 0x4dabf7, 0x51cf66, 0xff922b]; for (const s of [-1, 1]) F.push(part(rb(13.5, .34, .16, .04), 0xf06595, 0, DY - .20, s * 3.3 + .04), part(rb(.16, .34, 6.7, .04), 0xf06595, s * 6.76, DY - .20, .04)); for (let i = 0; i < 17; i++) F.push(part(new THREE.CylinderGeometry(.11, .11, .05, 18).rotateX(PI / 2), C[i % 5], -6.3 + i * .7875, DY - .20, 3.45)); D.add(fuse(F))}
  // the big paper
  const ez = new THREE.Group(), PW = 6.6, PH = 3.3, CW = 1200, CH = 600, tx = cv(CW, CH, () => {}), g2 = tx.image.getContext('2d'); S.scene.add(ez); let pm; {const f = W(0xb9793f), m = mat(0xffffff, {map: tx, roughness: .9, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .30}), b = mat(0xfffdf5); pm = add(ez, rb(PW, PH, .10, .03), [b, b, b, b, m, b], 0, 2.75, 0); for (const y of [-1, 1]) add(ez, rb(PW + .3, .18, .22, .05), f, 0, 2.75 + y * (PH / 2 + .05), 0); for (const x of [-1, 1]) {add(ez, rb(.18, PH + .2, .22, .05), f, x * (PW / 2 + .05), 2.75, 0); add(ez, rb(.18, 2.4, .18, .05), f, x * 2.4, 1.1, -.4, .16)}}
  let crowd = [], things = [];
  const T = {D, DY, ox: 0, g: g2, CW, CH, ez, get crowd() {return crowd}, get things() {return things},
    view(o = {}, now) {const tall = innerWidth < innerHeight, small = innerWidth < 900; S.view({x: o.dx || 0, y: 2.2, z: -.3, pit: .24, w: tall ? 11.4 : small ? 13.2 : 14.2, h: 5.8, ...o}, now)},
    corner() {S.put(-5.75, .75, .55)}, place() {D.position.set(0, 0, 0); S.deck = {x: 0, z: 0, w: 6.8, d: 3.4, y: DY}},
    // draw on the paper. x, z, s: where it stands and how big it is
    paper(f, o = {}) {ez.visible = true; ez.position.set(o.x || 0, DY - .02, o.z ?? -2.3); ez.scale.setScalar(o.s || 1); g2.fillStyle = '#fffdf5'; g2.fillRect(0, 0, CW, CH); T.rowAt = f(g2, CW, CH); tx.needsUpdate = true}, nopaper() {ez.visible = false},
    // the row of the paper under his finger
    hit(x, y) {if (!ez.visible) return -1; const h = S.ray(x, y).intersectObject(pm, false)[0]; if (!h || !h.uv || Math.abs(h.face.normal.z) < .5) return -1; const p = pm.worldToLocal(h.point.clone()); return T.rowAt ? T.rowAt((.5 - p.y / PH) * CH, (p.x / PW + .5) * CW) : -1},
    // things that belong to one question
    put(o, x, y, z, a = 0) {o.position.set(x, DY + y, z); o.rotation.y = a; S.scene.add(o); things.push(o); return o}, drop(o) {S.scene.remove(o); things = things.filter(q => q !== o)}, clear() {S.untag(); S.unring(); things.forEach(o => S.scene.remove(o)); things = []; T.nopaper()},
    async pop(o, s = 1, d = 0, t = .42) {o.scale.setScalar(.001); await S.wait(d); Sound.fx('jump'); await S.tween(t, q => o.scale.setScalar(Math.max(.001, s * back(q))))},
    fly(o, to, t = .6, h = .8, d = 0) {const p = o.position.clone(), s = o.scale.x; return S.wait(d).then(() => S.tween(t, k => {const e = k * k * (3 - 2 * k); o.position.set(p.x + ((to.x ?? p.x) - p.x) * e, p.y + ((to.y ?? p.y) - p.y) * e + Math.sin(k * PI) * h, p.z + ((to.z ?? p.z) - p.z) * e); if (to.s) o.scale.setScalar(s + (to.s - s) * e)}))},
    // buttons, or a tap in the picture: whatever he does first. L: [{t, v}], at(x, y) gives a v or undefined
    either(L, at, cls = '') {return S.hold(ok => {let done = false; const end = o => {if (done) return; done = true; S.tapF = null; ok(o)}; U.choose(L, cls).then(end, () => {}); S.tapF = (x, y) => {const v = at(x, y), o = L.find(q => q.v === v); if (o) {document.querySelectorAll('#ctl .opt').forEach(b => {b.disabled = true}); end(o)}}})},
    // friends watch from the sides of the deck
    async guests(L, quick, at = [[5.75, -.9, -.35], [-5.6, -1.4, .3]]) {for (const A of crowd) S.show(A, false); crowd = []; for (let i = 0; i < Math.min(L.length, at.length); i++) {const A = await S.pet(L[i]), [x, z, a] = at[i]; A.yf = null; A.glad = true; crowd.push(A); S.set(A, x, z, a); if (!quick) S.puff(x, DY + .2, z, 6)}},
    empty() {for (const A of crowd) {S.show(A, false); A.glad = false} crowd = []},
    glad() {if (crowd.length) S.cry(pick(crowd), .5); S.B.cheer = 1.6},
    // right or wrong: say why, show it, and go on. The answer of a part is true (a step forward) or false (a step back)
    async judge(ok, why, show, yes, hard) {if (ok) {U.good(yes || U.praise()); T.glad(); if (show) await show(true); await S.wait(yes ? 2.4 : 1.5); return true} U.bad(why); if (show) await show(false); await U.next(); return hard ? 'shown' : false},
    // a column (or a row) for each thing: he makes each one as big as it must be, with the buttons or by tapping it in the picture
    builder(rows, X, max = 8, start) {const v = start || rows.map(() => 0), w = document.createElement('div'); w.className = 'steps'; return S.hold(ok => {const show = () => w.querySelectorAll('output').forEach((o, i) => {o.textContent = v[i]}), go = (i, k) => {const q = v[i] + k; Sound.start(); if (q < 0 || q > max) {Sound.fx('nope'); return} v[i] = q; if (k < 0) Sound.fx('take'); X.to(i, q); show()}; rows.forEach((r, i) => {const d = document.createElement('div'); d.innerHTML = `<output>${v[i]}</output><small>${icoHTML(r.e, 34)}</small>`; d.prepend(U.btn('−', 'stp', () => go(i, -1), `one less: ${r.n}`)); d.querySelector('output').after(U.btn('+', 'stp', () => go(i, 1), `one more: ${r.n}`)); w.append(d)}); w.append(U.btn('✔ Done', 'go', () => {S.tapF = null; w.querySelectorAll('button').forEach(b => {b.disabled = true}); ok([...v])})); U.ctl(w); S.tapF = (x, y) => {const i = X.at(x, y); if (i !== undefined) go(i, 1)}})}
  }; T.place(); D.visible = false; ez.visible = false; return T}
