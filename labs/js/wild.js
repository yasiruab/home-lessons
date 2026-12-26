// More animal homes, for the Survivors lesson and its lab. They are added to the list of living worlds in puz/js/pics.js.
import * as THREE from 'three';
import {LIST, PICS} from '../../puz/js/pics.js';
import {makePicture} from '../../puz/js/world.js';
import {PLANTS} from './beastie.js';
const T = (k, L, tint) => ['plant', L.map(([x, z, s, a, c], i) => [k, x, z, s, a ?? i * 1.7, c ?? tint])], sm = (a, b, x) => {const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)};
const LAKE = (c, near = -3.6) => ({water: {c, y: -.12, z: -15.2}, yy: (x, z) => z > near ? 0 : z > near - 1 ? -.7 * sm(near, near - 1, z) : z > -25 ? -.7 : -.7 + sm(25, 34, -z) * (2.6 + 1.1 * Math.sin(x * .2))});
const JUNG = [T('jungle', [[-4.7, -5.6, .72], [5.0, -6.4, .75], [-8.5, -11, 1], [8.6, -12, 1], [.6, -14, 1.05], [-3.4, -16, 1.1]]), T('fern', [[-1.85, -3.1, .95], [2.0, -3.4, 1.05], [2.75, -2.7, .8], [-2.7, -3.9, 1.1]])];
const ACA = [['plant', [['acacia', -3.7, -7.2, .95, .4], ['acacia', 5.4, -11, 1.1, 2], ['acacia', -10.5, -17, 1.2, 1], ['bush', 2.6, -5.1, .65, 1, 0xe8e090], ['bush', -2.9, -4.8, .5, 2, 0xe8e090]]]];
const FAR = T('oak', [[-9, -29, 1.5], [-2, -31, 1.3], [5, -30, 1.6], [12, -31, 1.4]]), SP = T('snowpine', [[-3.6, -7, .85], [4.1, -8, .95], [-7.2, -12, 1.15], [8, -13.5, 1.2]]);
const BERG = [['iceberg', 3.0, -9, .9], ['iceberg', -3.6, -13, 1.2], ['iceberg', 8.5, -17, 1.6], ['peaks', [[-12, 14, 14, -58, 0x7a9ad8], [14, 18, 16, -64, 0x6f8fd0]]], 'clouds'];
Object.assign(LIST, {
  polarbear: ['polar bear', 'the icy north', 'ice', 'snow', .6, [...BERG, 'snowfall'], {...LAKE(0x2a9ae8, -4.2), s: 1.05}],
  frog: ['frog', 'the green pond', 'lush', 'mist', .5, [FAR, 'reeds', 'lilies', ['flies']], {...LAKE(0x2fb38a, -3.3), s: .9}],
  otter: ['otter', 'the clear river', 'lush', 'day', .55, [FAR, 'reeds', ['rocks', [[1.7, -2.9, .45], [2.2, -3.2, .3]], 0x8a94a4], 'clouds'], LAKE(0x2aa5e8, -3.5)],
  owl: ['owl', 'the forest at night', 'dim', 'night', .3, [T('oak', [[-3.6, -7.2, .9], [4.4, -8.4, .95], [-8.5, -13, 1.15], [9, -14, 1.2]]), ['stump', 0, -2.3, 1, .5], 'flies'], {up: .5, s: .8}],
  lion: ['lion', 'the grassland', 'gold', 'morn', .5, [...ACA, 'birds'], {s: 1.05}],
  tiger: ['tiger', 'the tall forest', 'jungle', 'gold', .6, [...JUNG], {s: 1.05}],
  leopard: ['leopard', 'the dry forest', 'olive', 'gold', .6, [T('oak', [[-3.6, -7.2, .9], [4.4, -8.4, .95], [-8.5, -13, 1.15], [9, -14, 1.2], [1.2, -17, 1.3]], 0xffe0a0), ['rocks', [[1.7, -2.9, .5], [2.3, -3.3, .6]], 0xb0a090]], {s: 1.05}],
  axisdeer: ['spotted deer', 'the dry forest', 'olive', 'day', -.6, [T('oak', [[-3.6, -7.2, .9], [4.4, -8.4, .95], [-8.5, -13, 1.15], [9, -14, 1.2], [1.2, -17, 1.3]], 0xffe0a0), 'clouds'], {s: 1.02}],
  // plants stand where the animal would be
  cactusP: ['cactus', 'the hot desert', 'sand', 'hot', 0, [['cactus', [[-3.4, -7, .9], [3.6, -9, 1.1]]], ['rocks', [[1.5, -2.6, .3], [-1.4, -3.0, .24]], 0xc98a5a], ['mesas'], 'clouds'], {k: 'lizard', plant: 1, mk: 'cactus'}],
  pineP: ['snow pine', 'the snowy forest', 'snow', 'snow', 0, [T('snowpine', [[-4.4, -9, .9], [4.6, -10, 1], [-8, -14, 1.2], [9, -15, 1.2]]), 'snowfall', 'clouds'], {k: 'fox', plant: 1, mk: 'pine'}],
  lilyP: ['water lily', 'the warm pond', 'lush', 'day', 0, [FAR, 'clouds'], {water: {c: 0x2aa5e8, y: -.12, z: -12, d: 40}, yy: (x, z) => z > -25 ? -.7 : -.7 + sm(25, 34, -z) * (2.6 + 1.1 * Math.sin(x * .2)), blades: [], fl: null, k: 'frog', plant: 1, mk: 'lily'}],
  leafP: ['bo leaf', 'the wet forest', 'jungle', 'mist', 0, JUNG, {fl: null, k: 'frog', plant: 1, mk: 'leaf'}],
  // empty homes for the animal she designs
  hotE: ['', 'the hot, dry desert', 'sand', 'hot', 0, [['cactus', [[-4.6, -7, .8], [4.6, -9, 1]]], ['mesas'], 'clouds'], {k: 'lizard', plant: 1}],
  coldE: ['', 'the icy, cold north', 'ice', 'snow', 0, [...BERG, 'snowfall'], {...LAKE(0x2a9ae8, -5.4), k: 'fox', plant: 1}],
  wetE: ['', 'the wet river', 'lush', 'day', 0, [FAR, 'reeds', 'lilies', 'clouds'], {...LAKE(0x2aa5e8, -4.4), k: 'frog', plant: 1}],
  woodE: ['', 'the brown forest floor', 'autumn', 'gold', 0, [T('oak', [[-4.6, -8, .9], [4.6, -9, .95], [-8.5, -13, 1.15], [9, -14, 1.2]], 0xffc070)], {k: 'fox', plant: 1}]});
export async function world(id) {const P = await makePicture(id); if (P.D.plant) {P.A.g.visible = false; P.A.node.visible = false; if (P.D.mk) {const g = P.plant = PLANTS[P.D.mk](); P.scene.add(g); if (g.tick) P.ticks.push(g.tick)}} return P}
