// Bolt the Block Bot in 3D, the same model as in the explainer videos.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const P = (c, o = {}) => new THREE.MeshStandardMaterial({color: c, roughness: .38, metalness: 0, ...o});
const rb = (w, h, d, r = .12) => new RoundedBoxGeometry(w, h, d, 3, r);
const add = (par, g, m, x = 0, y = 0, z = 0) => {const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; par.add(o); return o};
const blinkAt = t => {const p = t % 3.7; return p < .13 ? Math.max(.08, Math.abs(p - .065) / .065) : 1};
export function makeBolt() {
  const g = new THREE.Group(), root = new THREE.Group(); g.add(root);
  const TEAL = P(0x20c997), ORANGE = P(0xfd7e14), BLUE = P(0x4263eb), NAVY = P(0x1b2a6b), YEL = P(0xffd43b), MINT = P(0xe6fcf5, {roughness: .25});
  const legs = [];
  for (const s of [-1, 1]) {const leg = new THREE.Group(); leg.position.set(s * .33, .95, 0); root.add(leg);
    add(leg, rb(.42, .78, .46, .1), BLUE, 0, -.42, 0); add(leg, rb(.58, .2, .74, .08), NAVY, 0, -.86, .1); legs.push(leg)}
  const body = new THREE.Group(); body.position.y = .95; root.add(body);
  add(body, rb(1.5, 1.05, .95, .2), ORANGE, 0, .5, 0); add(body, rb(.56, .46, .08, .035), YEL, 0, .52, .48);
  const tick = new THREE.Shape(); tick.moveTo(-.16, .02); tick.lineTo(-.05, -.09); tick.lineTo(.17, .13); tick.lineTo(.13, .17); tick.lineTo(-.05, -.01); tick.lineTo(-.12, .06); tick.closePath();
  add(body, new THREE.ExtrudeGeometry(tick, {depth: .03, bevelEnabled: false}), P(0x2f9e44), 0, .52, .52);
  const arms = [];
  for (const s of [-1, 1]) {const arm = new THREE.Group(); arm.position.set(s * .86, .86, 0); body.add(arm);
    add(arm, rb(.34, .72, .34, .12), ORANGE, 0, -.3, 0); add(arm, new THREE.SphereGeometry(.21, 18, 14), TEAL, 0, -.74, 0); arms.push(arm)}
  const head = new THREE.Group(); head.position.y = 1.06; body.add(head);
  add(head, rb(1.78, 1.3, 1.2, .28), TEAL, 0, .66, 0);
  for (const s of [-1, 1]) {add(head, new THREE.CylinderGeometry(.21, .21, .22, 24), TEAL, s * .45, 1.38, 0);
    add(head, new THREE.CylinderGeometry(.13, .13, .16, 18), YEL, s * .94, .7, 0).rotation.z = Math.PI / 2}
  add(head, rb(1.36, .92, .1, .045), MINT, 0, .66, .58);
  const eyes = [];
  for (const s of [-1, 1]) {const e = new THREE.Group(); e.position.set(s * .3, .8, .64); head.add(e);
    add(e, new THREE.SphereGeometry(.13, 20, 14), NAVY).scale.z = .45; add(e, new THREE.SphereGeometry(.045, 10, 8), P(0xffffff), .04, .045, .05); eyes.push(e);
    add(head, new THREE.SphereGeometry(.1, 14, 10), P(0xffa8a8), s * .5, .5, .63).scale.z = .25}
  add(head, new THREE.TorusGeometry(.17, .035, 8, 20, Math.PI), NAVY, 0, .5, .64).rotation.z = Math.PI;
  // walk: 0..1 how fast; ph: where the legs are in the step; wave and cheer: 0..1
  g.pose = (t, {walk = 0, ph = 0, wave = 0, cheer = 0, look = 0} = {}) => {
    const sw = Math.sin(ph); root.position.y = Math.abs(sw) * .1 * walk + Math.abs(Math.sin(t * 2.2)) * .03;
    body.rotation.z = Math.sin(t * 1.6) * .03; head.rotation.z = Math.sin(t * 1.3 + 1) * .05; head.rotation.y = look;
    const b = blinkAt(t); eyes.forEach(e => e.scale.y = b);
    legs[0].rotation.x = sw * .7 * walk; legs[1].rotation.x = -sw * .7 * walk;
    arms[0].rotation.set(-sw * .6 * walk, 0, -.12 - cheer * 2.6); arms[1].rotation.set(sw * .6 * walk, 0, .12 + cheer * 2.6 + wave * (2.4 + Math.sin(t * 9) * .35));
  };
  return g;
}
