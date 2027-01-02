// Part 1. Fur, feathers, scales, wet skin. (Cambridge 2Bs.01)
import {THREE} from 'adv/base.js';
import {pick, fresh, shuffle, cap} from 'adv/kit.js';
import {ting} from 'adv/tune.js';
import {kit, AN, a, nm, lens} from './kit.js';
const CO = {fur: ['fur', '🐻'], feathers: ['feathers', '🪶'], scales: ['scales', '🐟'], wet: ['smooth, wet skin', '🐸']}, CK = Object.keys(CO), by = c => Object.keys(AN).filter(k => AN[k][2] === c), LK = {fur: 'fur', feathers: 'feathers', scales: 'scales', wet: 'wet'}, says = k => `${cap(a(k))} has <b>${CO[AN[k][2]][0]}</b>.`;
export function makeSkin(S, U, T) {
  const G = new THREE.Group(); S.scene.add(G); G.visible = false; const K = kit(S, T, U), wipe = () => K.clear(), glass = (k, x, s = 1.25) => {const o = T.put(lens(LK[k]), x, 1.65, .2); o.scale.setScalar(s); return o};
  const show = (id, c, t2) => async () => {wipe(); K.look({y: 1.6, h: 4.6}); const A = await K.pet(id, -2.3, -.2, {s: 2.9}); await S.wait(2.0); const o = glass(c, 2.2); T.pop(o, 1.25).catch(() => {}); S.cry(A); S.tag({x: 2.2, y: T.DY + 3.0, z: .4}, CO[c][0].replace('smooth, ', ''), '#7048e8', .15, 1.2); ting(1.2); await S.wait(2.6); if (t2) {await K.pet(t2, 4.9, -.9, {s: 1.9, a: -.3}); await S.wait(1.6)}};
  return {id: 'skin', n: 'Fur, feathers, scales', em: '🔍', sub: 'what is on their bodies?', need: 6, G, cast: ['puppy', 'kitten'], codes: '2Bs.01', start() {K.pre(['lion', 'parrot', 'clownfish', 'frog'])}, leave() {G.visible = false; wipe()}, each: (dt, t) => K.each(dt, t),
    learn: [
      {t: 'The first guest! Look closely with the magnifying glass. A lion has <b>fur</b>. Fur keeps it warm.', run: show('lion', 'fur')},
      {t: 'A parrot has <b>feathers</b>. They are light, so it can fly. Only birds have feathers!', run: show('parrot', 'feathers')},
      {t: 'A fish has <b>scales</b>. They are hard and keep its body safe. A crocodile has scales too, but they are dry.', run: show('clownfish', 'scales', 'crocodile')},
      {t: 'A frog has <b>smooth, wet skin</b>. No fur, no feathers and no scales!', run: show('frog', 'wet')}],
    make(i, hist) {const t = ['cover', 'which', 'lens', 'cover', 'which', 'lens', 'odd', 'cover'][i % 8]; return fresh(() => {if (t === 'cover') {const c = pick(CK), k = pick(by(c)); return {ty: t, k, c, a: c}} if (t === 'odd') {const c = pick(['fur', 'feathers', 'scales']), d = pick(CK.filter(v => v !== c)), r = pick(by(d)), L = shuffle([r, ...shuffle(by(c)).slice(0, 2)]); return {ty: t, c, k: r, L, a: L.indexOf(r)}} const c = pick(CK), k = pick(by(c)), L = shuffle([k, ...shuffle(CK.filter(v => v !== c)).slice(0, 2).map(v => pick(by(v)))]); return {ty: t, c, k, L, a: L.indexOf(k)}}, hist, q => [q.ty, q.c, q.k].join())},
    async play(q) {wipe(); K.look({y: 1.6, h: 4.6});
      if (q.ty === 'cover') {const A = await K.pet(q.k, 0, -.2, {s: 2.8}); U.ask(`Look at the <b>${nm(q.k)}</b>. What is on its body?`); const r = await U.choose(shuffle([q.c, ...shuffle(CK.filter(v => v !== q.c)).slice(0, 2)]).map(v => ({t: `${CO[v][1]} ${CO[v][0]}`, v})), 'word'); U.mark(q.a); return T.judge(r.v === q.a, says(q.k), async () => {A.x = -2; glass(q.c, 2.3)}, `Yes! ${says(q.k)}`)}
      if (q.ty === 'lens') {K.look({y: 2.1, h: 5.6}); await K.three(q.L, {s: 1.8}); K.names(q.L); const o = T.put(lens(LK[q.c]), 0, 3.5, -.6); o.scale.setScalar(.95); U.ask('Look into the magnifying glass! <b>Whose body</b> is this?')} else {await K.three(q.L); K.names(q.L); U.ask(q.ty === 'odd' ? `Two of them have <b>${CO[q.c][0]}</b>. Who does <b>NOT</b> have ${CO[q.c][0]}?` : `Which guest has <b>${CO[q.c][0]}</b>?`)}
      const r = await T.either(q.L.map((k, v) => ({t: nm(k), v})), (x, y) => K.at(x, y), 'word'); U.mark(q.a); return T.judge(r.v === q.a, says(q.k), null, `Yes! ${says(q.k)}`)}}}
