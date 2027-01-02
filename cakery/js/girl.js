// Sprinkles as a baker: her pink dress, a white apron and a tall white hat.
import * as THREE from 'three';
import {makeCast} from 'bakery/cast.js';
import {S, C, paint, heartGeo, PI} from 'bakery/kit.js';
import {mesh} from '../../bakery/js/common.js';
export const guide = () => {
  const g = makeCast('cat', {girl: 1, dress: 0xff5fa2, shoe: 0x7048e8}), h = g.head, w = paint(0xffffff, .75), b = g.children[0];
  mesh(h, C(.3, .28, .2, 30), w, 0, .5, -.02).rotation.x = -.08; mesh(h, new THREE.TorusGeometry(.292, .026, 8, 36), paint(0xff8fbf, .6), 0, .44, -.02).rotation.x = PI / 2 - .08;
  for (let i = 0; i < 6; i++) {const a = i * PI / 3; mesh(h, S(.17, 16, 12), w, Math.sin(a) * .19, .69, -.03 + Math.cos(a) * .19)} mesh(h, S(.21, 18, 14), w, 0, .78, -.03);
  const a = mesh(b, new THREE.SphereGeometry(.335, 24, 16, PI * .2, PI * .6, PI * .25, PI * .42), paint(0xffffff, .8, {side: THREE.DoubleSide}), 0, .73, .02); a.scale.set(1.05, 1.05, 1.05); const q = mesh(b, heartGeo(.07, .03), paint(0xff4f93, .4), 0, .76, .39); q.rotation.x = -.06;
  g.traverse(o => {if (o.isMesh) o.castShadow = true}); const p0 = g.pose; g.pose = (t, m = {}) => {p0(t, m); if (m.wave) g.arms[1].rotation.set(0, 0, 2.5 + Math.sin(t * 9) * .3)}; g.scale.setScalar(.92); return g};
