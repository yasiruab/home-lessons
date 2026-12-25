// What all parts do at the counter: customers come and go, things with prices, counting money out loud.
import {makeGood, makePrice, GOODS} from './goods.js';
import {KINDS, sum, sortBig} from './money.js';
import {fuse, part, rb, box, W, mat, add, V} from './land.js';
import {pick, Sound, THREE} from './kit.js';
import {ting, kaching} from './tune.js';
const PI = Math.PI, STEP = {z: -2.75, y: 1.35};
export function makeTable(S, U, M, D) {
  S.ting = () => ting(); let goods = [], guests = [], ox = 0, oz = 0; const crates = {}, crate = h => {const g = new THREE.Group(); g.add(fuse([part(rb(1.15, h, .95, .05), 0xd9a05a, 0, h / 2, 0), part(rb(1.2, .10, 1.0, .03), 0xa86a38, 0, h - .05, 0), part(rb(1.2, .10, 1.0, .03), 0xa86a38, 0, .05, 0)])); return g};
  const T = {STEP, get goods() {return goods}, get guests() {return guests}, get ox() {return ox}, get oz() {return oz},
    view(o = {}, now) {const small = innerWidth < 900, tall = innerWidth < innerHeight; S.view({x: ox + .10, y: 1.92, z: oz - .35, pit: .43, w: tall ? 10.8 : small ? 12.6 : 13.6, h: 4.95, ...o}, now)},
    // Bolt stands to the left of the counter
    corner() {S.put(ox - 6.05, oz - .9, .45)},
    place(x = 0, z = 0) {ox = x; oz = z; D.go(x, z)},
    clear() {M.clear(); S.untag(); S.unring(); goods.forEach(g => S.scene.remove(g.o, g.p)); goods = []; D.set(0); D.open = 0},
    // small animals stand on a box, so that their faces are above the counter
    lift: A => {const h = A.I.size.y; return h < 1.25 ? Math.min(.9, 1.3 - h) : 0},
    async guest(id, x = 0, o = {}) {const A = await S.pet(id), up = T.lift(A), y = STEP.y + up, X = ox + x, Z = oz + STEP.z; if (!guests.includes(A)) guests.push(A); A.glad = true; if (up) {const b = crates[id] ||= (() => {const c = crate(up); S.scene.add(c); return c})(); b.visible = true; b.position.set(X, STEP.y, Z)} A.yf = () => 0; if (o.quick) {S.set(A, X, Z, 0, y); return A} const s = o.from || (x < 0 ? -1 : 1); S.set(A, X + s * 1.9, Z - 1.7, -s * .8, 0); await S.hop(A, X, Z, y, 0, .62); return A},
    // the old customer hops down to the beach
    bye(A) {guests = guests.filter(g => g !== A); if (!A || !A.on) return; const s = A.x > ox ? 1 : -1; A.glad = false; if (crates[A.id0]) crates[A.id0].visible = false; S.hop(A, A.x + s * 2.2, A.z - 2.4, 0, s * 1.4, .6).then(() => S.show(A, false)).catch(() => {})},
    // a new customer for a new question
    async turn(L, x = 0) {const old = guests[0], id = pick(L.filter(k => !guests.some(g => g.id0 === k))) || L[0]; T.bye(old); return T.guest(id, x)},
    empty() {for (const A of guests) {S.show(A, false); A.yf = null; A.glad = false} for (const k in S.pets) if (S.pets[k].yf) {S.pets[k].yf = null; S.show(S.pets[k], false)} guests = []; for (const k in crates) crates[k].visible = false},
    glad() {for (const A of guests) S.cry(A, .5); S.B.cheer = 1.6},
    // something to buy, with its price
    good(k, price, u = -3.55, v = -.62, o = {}) {const s = o.s || 1.0, g = makeGood(k, s), w = M.at(u, v, .03), p = price === null ? null : makePrice(price, o.price); g.position.copy(w); g.rotation.y = o.a ?? .0; S.scene.add(g); if (p) {const q = M.at(u + (o.pu ?? 1.22 * s + .12), v + (o.pv ?? .10), .02); p.position.copy(q); p.scale.setScalar(o.ps || 1); S.scene.add(p)} const e = {k, G: GOODS[k], price, o: g, p, u, v, s, w}; goods.push(e); if (!o.quick) {const d = o.d || 0; g.scale.setScalar(.001); if (p) p.scale.setScalar(.001); S.wait(d).then(() => {Sound.fx('jump'); return S.tween(.4, q => {const e_ = q < 1 ? 1 + 2.70158 * (q - 1) ** 3 + 1.70158 * (q - 1) ** 2 : 1; g.scale.setScalar(Math.max(.001, s * e_)); if (p) p.scale.setScalar(Math.max(.001, (o.ps || 1) * e_))})}).catch(() => {})} return e},
    pickGood(x, y) {let b = null, bd = 90; for (const g of goods) {const h = .5 * g.s, a = S.screen(g.w.x, g.w.y + h, g.w.z), c = g.p ? S.screen(g.p.position.x, g.p.position.y + .3, g.p.position.z) : a, d = Math.min(Math.hypot(a[0] - x, a[1] - y), Math.hypot(c[0] - x, c[1] - y)); if (d < bd) {bd = d; b = g}} return b},
    // count it out loud: the biggest first, and the till shows how much there is so far
    async count(L, o = {}) {let n = o.from || 0; const Q = o.asis ? L : [...L].sort((a, b) => b.K.v - a.K.v || b.K.note - a.K.note); if (!o.from) D.set(0); for (const i of Q) {n += i.K.v; M.hop(i, .5, .4); S.untag(o.keep ? {} : undefined); M.tag(i, String(n), o.c || '#2b8a3e', 1.15); D.set(n); if (!o.quiet) Sound.say(String(n)); if (!Q.quietTing) ting(); await S.wait(o.t || .95)} return n},
    // all of it goes into the till
    async toTill(L = M.L) {S.untag(); D.open = 1; const Q = [...L]; Q.forEach((i, n) => M.to(i, {u: 5.3, v: .9, h: .1, s: .25}, {t: .5, d: n * .04, h: 1.4, end: j => {M.remove(j)}})); await S.wait(.45 + Q.length * .04); kaching(); D.open = 0; await S.wait(.25)},
    // he taps one of these coins or notes
    tapMoney(L) {return S.hold(ok => {S.tapF = (x, y) => {const i = M.pick(x, y, L); if (i) {S.tapF = null; ok(i)}}})}
  };
  return T}
