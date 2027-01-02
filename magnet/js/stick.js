// Part 1. What does a magnet pick up? (Cambridge 1Pe.02)
import {THREE} from 'adv/base.js';
import {pick, fresh, shuffle, cap, Sound} from 'adv/kit.js';
import {ting} from 'adv/tune.js';
import {rig, IT, nm} from './kit.js';
const YES = ['clip', 'nail', 'key', 'steelcan', 'pin', 'spoon'], NO = ['duck', 'wood', 'glass', 'sock', 'book'];
export const says = k => IT[k][1] ? `${cap(IT[k][0])} sticks. It is made of <b>${IT[k][2]}</b>.` : `${cap(IT[k][0])} does not stick. ${cap(IT[k][2])} is <b>not</b> pulled by a magnet.`;
export const three = (S, U, T, K) => async (q, ask, yes, no) => {const {c, X, O} = K.bench(q.L); U.ask(ask); const i = await K.drive(c, X, q.a, [0, T.DY, 0], () => U.say('Move the crane over a thing first!')); U.ctl([]); await c.grab(O[i], IT[q.L[i]][1]); return T.judge(i === q.a, no, null, yes)};
export function makeStick(S, U, T) {
  const G = new THREE.Group(); S.scene.add(G); G.visible = false; const K = rig(S, T, U), wipe = () => K.clear(), run3 = three(S, U, T, K);
  const show = (L, t) => async () => {wipe(); const {c, X, O} = K.bench(L); await K.calm(6); for (let i = 0; i < L.length; i++) {await c.go(X[i], .5); await c.grab(O[i], IT[L[i]][1]); if (c.held && i < L.length - 1) await c.drop()} t && t(); ting(1.2); await S.wait(1)};
  return {id: 'stick', n: 'What sticks?', em: '🧲', sub: 'drive the magnet crane', need: 6, G, cast: ['squirrel', 'puppy'], codes: '1Pe.02', leave() {G.visible = false; wipe()}, each: (dt, t) => K.each(dt, t),
    learn: [
      {t: 'This is a <b>magnet</b>! It pulls things made of <b>iron</b> or <b>steel</b>, like a nail, a key and a food tin.', run: show(['nail', 'key', 'steelcan'])},
      {t: 'It does <b>not</b> pull wood, wool or plastic. They stay on the ground.', run: show(['wood', 'sock', 'duck'])},
      {t: 'Look closely! The paper clip jumps up <b>before</b> the magnet touches it. The pull goes through the <b>air</b>!', async run() {wipe(); const {c, O} = K.bench(['clip']); await K.calm(4); await c.to(O[0].base + O[0].top + .5 + .78 - c.H, 2.2); S.tag({x: 1.6, y: T.DY + 1.4, z: -.6}, 'no touching!', '#7048e8', .1, 1.2); await S.wait(1.5); await c.grab(O[0], 1); ting(1.2); await S.wait(1)}}],
    make(i, hist) {const t = ['drive', 'test', 'drive', 'not', 'test', 'drive', 'air', 'not'][i % 8]; return fresh(() => {if (t === 'drive' || t === 'not') {const w = t === 'drive', r = pick(w ? YES : NO), L = shuffle([r, ...shuffle(w ? NO : YES).slice(0, 2)]); return {ty: t, r, L, a: L.indexOf(r)}} if (t === 'test') {const k = pick(Math.random() < .5 ? YES : NO); return {ty: t, r: k, a: IT[k][1] ? 'yes' : 'no'}} return {ty: t, r: pick(['clip', 'pin', 'nail']), a: 'yes'}}, hist, q => [q.ty, q.r].join())},
    async play(q) {wipe();
      if (q.ty === 'drive') return run3(q, 'Drive the crane! Pick up the thing that <b>sticks to a magnet</b>.', `Yes! ${says(q.r)}`, says(q.r));
      if (q.ty === 'not') {const {c, X, O} = K.bench(q.L); U.ask('Two things stick to the magnet. Which one does <b>NOT</b> stick?'); const r = await T.either(q.L.map((k, v) => ({t: nm(k), v})), (x, y) => K.near(x, y, X.map((x, i) => [i, x, -1.1]), 1, 150), 'word'); U.mark(q.a); await c.go(X[r.v], .6); await c.grab(O[r.v], IT[q.L[r.v]][1]); return T.judge(r.v === q.a, says(q.r), null, `Yes! ${says(q.r)}`)}
      const {c, O} = K.bench([q.r]), air = q.ty === 'air'; U.ask(air ? `The magnet comes near the ${nm(q.r)}, but it does not touch it. Can it <b>still pull</b> it?` : `Here is <b>${IT[q.r][0]}</b>. Will it <b>stick</b> to the magnet?`); const r = await U.choose([{t: air ? '✔ Yes, through the air' : '🧲 Yes, it sticks', v: 'yes'}, {t: air ? '✖ No, it must touch' : '🚫 No, it stays', v: 'no'}], 'word'); U.mark(q.a); await c.grab(O[0], IT[q.r][1]); return T.judge(r.v === q.a, air ? 'The pull of a magnet goes <b>through the air</b>. The thing jumps up before the magnet touches it.' : says(q.r), null, air ? 'Yes! Magnets pull without touching.' : `Yes! ${says(q.r)}`)}}}
