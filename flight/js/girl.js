// Sprinkles as a pilot: her pink dress, a white scarf that waves, and goggles on her head.
import * as THREE from 'three';
import {makeCast} from 'bakery/cast.js';
import {G, S, paint, gold, PI} from 'bakery/kit.js';
import {mesh} from '../../bakery/js/common.js';
export function pilot() {
  const g = makeCast('cat', {girl: 1, dress: 0xff5fa2, shoe: 0x7048e8}), h = g.head, sc = paint(0xffffff, .7), lens = paint(0x9be7ff, .1, {emissive: 0x3bc9db, emissiveIntensity: .35}), strap = paint(0x7a4320, .7);
  for (const s of [-1, 1]) {const r = mesh(h, new THREE.TorusGeometry(.125, .034, 10, 26), gold(), s * .15, .31, .40); r.rotation.x = -.72; const l = mesh(h, S(.118, 20, 12), lens, s * .15, .31, .395); l.scale.z = .35; l.rotation.x = -.72} const b = mesh(h, new THREE.TorusGeometry(.515, .03, 8, 44), strap, 0, .2, -.02); b.rotation.x = PI / 2 - .24; b.scale.set(1.04, .97, 1.6);
  const n = mesh(g, new THREE.TorusGeometry(.19, .075, 10, 28), sc, 0, 1.06, 0); n.rotation.x = PI / 2; const tail = G(); tail.position.set(-.12, 1.06, -.16); g.add(tail); const T = [0, 1, 2, 3].map(i => {const m = mesh(tail, new THREE.BoxGeometry(.16, .05, .2), i === 3 ? paint(0xff9dc0, .7) : sc, 0, 0, -.1 - i * .17); return m}); g.traverse(o => {if (o.isMesh) o.castShadow = true});
  const p0 = g.pose; g.wind = 0; g.sit = 0; g.pose = (t, m = {}) => {p0(t, {...m, sit: g.sit || m.sit}); if (m.wave) g.arms[1].rotation.set(0, 0, 2.5 + Math.sin(t * 9) * .3); const w = g.wind; T.forEach((q, i) => {q.position.y = -(1 - w) * (i + 1) * .13 + Math.sin(t * (5 + w * 9) - i * 1.1) * .03 * (1 + w * 2) * (i + 1) * .6; q.position.z = -.1 - i * (.06 + .11 * w); q.rotation.x = (1 - w) * 1.1})}; return g}
export const guide = () => {const g = pilot(); g.scale.setScalar(.92); return g};
