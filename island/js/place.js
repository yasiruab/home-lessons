// Two lands: the animals' island (natural) and Block Town (all his blocks), joined by a bridge.
// Each land keeps its own numbers. The town's numbers are the block grid, so every saved block stays where it is.
// Half-way over the bridge the page changes from one set of numbers to the other; OFF says how far apart they are, so nothing seems to jump.
import * as I from './terrain.js';
import {townY, townIn, townShore, TSEA} from './town.js';
export const AT = {town: false};
export const OFF = {x: -198, y: 2, z: 24};                                    // a town spot + OFF = the same spot in island numbers
export const BRIDGE = {x0: -52, x1: -84.5, z: 24, w: 1.45, mid: -68};         // island numbers: from the beach to the town's road
const Y0 = I.groundY(BRIDGE.x0, BRIDGE.z) + .06, sm = t => t * t * (3 - 2 * t);
export const deckAt = x => {const t = Math.max(0, Math.min(1, (BRIDGE.x0 - x) / (BRIDGE.x0 - BRIDGE.x1))); return Y0 + (OFF.y - Y0) * sm(t) + 1.5 * Math.sin(Math.PI * t)};
// the height of the bridge here, or null
export const deck = (x, z, m = 0) => {if (AT.town) {x += OFF.x; z += OFF.z} return Math.abs(z - BRIDGE.z) < BRIDGE.w + m && x < BRIDGE.x0 + .3 && x > BRIDGE.x1 - .3 ? deckAt(x) - (AT.town ? OFF.y : 0) : null};
export const rail = (x, z) => {if (AT.town) {x += OFF.x; z += OFF.z} const d = Math.abs(z - BRIDGE.z); return d >= BRIDGE.w - .25 && d < BRIDGE.w + .45 && x < BRIDGE.x0 - 1.5 && x > BRIDGE.x1 + .2};
export const groundY = (x, z) => AT.town ? townY(x, z) : I.groundY(x, z);
export const shoreD = (x, z) => AT.town ? townShore(x, z) : I.shoreD(x, z);
export const plainD = (x, z) => I.plainD(x, z);
export const pondD = (x, z) => AT.town ? I.pondD(x, z) : 99;
export const water = (x, z) => AT.town ? (I.pondD(x, z) < 0 ? I.POND.y : null) : I.water(x, z);
export const seaY = () => AT.town ? TSEA : I.SEA;
export {townIn};
export {PLAIN} from './terrain.js';
