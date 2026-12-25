// The ending: the lines between the pieces melt away, the board stands up, the picture becomes a window, and the animal walks out of it.
import * as THREE from 'three';
import {WIN, EYE, ang} from './world.js';
import {TOP, ease} from './stage.js';
import {Snd} from './snd.js';
import {Sound} from 'isle/sound.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// how the animal gets out: hop is how high it jumps over the edge, from where to where
const WAY = {cheetah: {hop: .95, from: -1.35, to: 1.5}, seahorse: {swim: 1, to: 1.25, up: .34}, redpanda: {hop: .9, from: -1.2, to: 1.4}, pelican: {hop: .56, from: -.95, to: 1.3}, chipmunk: {hop: 1.0, from: -.9, to: 1.35}, fishingcat: {hop: .9, from: -1.3, to: 1.5}, party: {hop: .46, from: -.8, to: 1.2}};
const way = P => {if (WAY[P.id]) return WAY[P.id]; const D = P.D, A = P.A; if (D.girl) return WAY.party; const [w, h, l] = A.size, L = Math.max(w, l); if (D.sea && /fish|tuna/.test(P.id) && !/star/.test(P.id)) return {swim: 1, to: cl(1.05 + L * .16, 1.25, 1.5), up: .34}; if (A.up > .3) return {fly: 1, to: 1.35, hop: .5}; return {hop: cl(2.12 - h, .42, 1), from: -cl(.55 + L * .34, .85, 1.45), to: cl(1.05 + L * .17, 1.2, 1.55)}};
export function makeShow(S) {
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w, WIN.h), new THREE.MeshBasicMaterial({transparent: true, opacity: 0})); glass.visible = false; glass.renderOrder = 5; S.P.add(glass);
  const X = {glass, out: null, mv: null, glad: false}; let pk = 0, pkT = 0;
  X.peek = (on, film, z) => {pkT = on ? 1 : 0; if (on) {glass.material.map = film.tex; glass.material.needsUpdate = true; glass.position.z = z + .02}};
  // moving an animal: walk to a place, or jump in an arc. The height is measured from the ground of the picture
  const go = (A, x, z, sp = 1.5) => S.hold(ok => {X.mv = {A, x, z, sp, ok}}), hop = (A, x, z, up, h, s = 1) => S.hold(ok => {X.mv = {A, x0: A.x, z0: A.z, u0: A.up, x, z, up, h, s, t: 0, ok}}), face = (A, a, s = .5) => S.hold(ok => {X.mv = {A, a0: A.a, da: ang(a - A.a), s, t: 0, turn: 1, ok}});
  X.step = (dt, T) => {if (!X.busy) {pk += (pkT - pk) * (1 - Math.exp(-dt * 16)); glass.material.opacity = pk; glass.visible = pk > .01}
    const m = X.mv; if (!m) return; const A = m.A; if (m.turn) {m.t += dt; const e = ease(cl(m.t / m.s)); A.a = m.a0 + m.da * e; A.v = .5; if (m.t >= m.s) {A.v = 0; X.mv = null; m.ok()} return}
    if (m.h !== undefined) {m.t += dt; const k = cl(m.t / m.s); A.x = m.x0 + (m.x - m.x0) * k; A.z = m.z0 + (m.z - m.z0) * k; A.up = m.u0 + (m.up - m.u0) * k + Math.sin(k * PI) * m.h; A.v = 0; A.a += ang(Math.atan2(m.x - m.x0, m.z - m.z0) - A.a) * Math.min(1, dt * 9); if (k >= 1) {A.up = m.up; X.mv = null; m.ok()} return}
    const dx = m.x - A.x, dz = m.z - A.z, d = Math.hypot(dx, dz); if (d < .05) {A.v = 0; X.mv = null; m.ok(); return} A.a += ang(Math.atan2(dx, dz) - A.a) * Math.min(1, dt * 7); A.v += (Math.min(m.sp, d * 3 + .3) - A.v) * Math.min(1, dt * 6); const g = Math.min(d, A.v * dt); A.x += dx / d * g; A.z += dz / d * g};
  // where the camera stands at the end. The words are on the right, or below on a tall screen
  X.end = () => {const asp = S.vw / S.vh, t = Math.tan(S.cam.fov * PI / 360), wide = asp > 1.05, need = Math.max(1.72 / t, (wide ? 3.3 : 1.95) / (t * asp)); return wide ? {p: V(1.6, 1.95, .55 + need), t: V(1.05, .98, .3)} : {p: V(.5, 1.75, .6 + need), t: V(0, -.12, .3)}};
  X.back = () => {if (X.out) {const P = X.out, A = P.A; P.scene.add(A.node); Object.assign(A, {x: P.home.x, z: P.home.z, a: P.home.a, up: P.home.up, v: 0}); P.floor0 = undefined; X.out = null} X.mv = null; X.glad = false; X.busy = false; S.win = null; S.both = null; glass.visible = false; pk = pkT = 0; glass.material.opacity = 0};
  X.play = async (J, ui) => {const film = J.film, P = film.pic, A = P.A, W = way(P); X.busy = true; S.hand = null; S.onsize = null; pk = pkT = 0; glass.visible = false; ui.quiet();
    // the pieces shine and become one picture
    Snd.sweep(); await S.tween(.85, k => {for (const c of J.cards) {c.userData.flat.value = k; c.userData.lift.value = Math.sin(k * PI) * .55}}); for (let i = 0; i < 5; i++) S.puff(S.world(-1.2 + i * .6, (i % 2 - .5) * .9, .3), 8, S.PARTY, {w: .5, d: .5, v: .9, up: 2, l: .9});
    if (J.settle) await J.settle(); const z = J.zq + .006; Object.assign(glass.material, {map: film.tex}); glass.material.needsUpdate = true; glass.position.z = z; glass.visible = true; await S.tween(.35, k => {glass.material.opacity = k}); J.hide();
    // the board stands up, and the camera comes to the place where the picture is seen as it is
    Snd.whoosh(); S.tween(1.55, k => S.stand(k, z)); await S.camTo(EYE.clone(), V(0, WIN.y, 0), 1.65); S.stand(1, z); S.win = P; glass.visible = false; X.out = P; P.floor0 = 0; X.glad = true; await S.wait(.25);
    // it wakes up
    ui.say(`Look! ${P.D.a} is <b>alive</b>!`); Snd.win(); P.trick(); const e = X.end(); S.camTo(V(e.p.x * .25, 1.55, 5.2), V(0, 1.2, 0), 1.6); await S.wait(2.1);
    // and comes out of the frame
    if (W.swim) {S.both = A.node; Snd.whoosh(); S.camTo(e.p, e.t, 2.6); let n = 0; X.bub = () => {if (n++ % 3 === 0) S.puff({x: A.x, y: A.up + .6, z: A.z}, 1, [0xffffff, 0xbfefff], {v: .25, up: .9, g: -.6, l: 1.1, w: .4, d: .3})}; X.mv = null; const u0 = A.up; let u = 0; S.tween(2.2, k => {A.up = u0 + (W.up - u0) * ease(k) + Math.sin(k * PI) * .04}); await go(A, 0, W.to, 1.25); X.bub = null; A.up = W.up}
    else if (W.fly) {P.trick(); await S.wait(.5); S.both = A.node; S.camTo(e.p, e.t, 2.1); Snd.whoosh(); await hop(A, 0, W.to, TOP, W.hop, 1.35); S.puff({x: 0, y: TOP + .05, z: W.to}, 14, [0xffffff, 0xffe9b8], {v: 1.1, up: .8, w: .5})}
    else {await go(A, 0, W.from, 1.35); S.both = A.node; S.camTo(e.p, e.t, 1.9); Snd.whoosh(); await hop(A, 0, W.to, TOP, W.hop, .85); Sound.thud && Snd.clack(); S.puff({x: 0, y: TOP + .05, z: W.to}, 14, [0xffffff, 0xffe9b8], {v: 1.1, up: .8, w: .5})}
    S.room.add(A.node); S.both = null; await face(A, W.swim && A.size[2] > 1.7 ? .95 : .22, .5); P.trick(); for (const x of [-1.6, 0, 1.6]) S.puff({x, y: 2.5, z: .5}, 40, S.PARTY, {v: 1.8, up: 1.8, l: 2.1, g: 2, w: .8}); X.busy = false};
  return X}
