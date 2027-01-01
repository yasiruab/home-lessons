// Small helpers that every part uses.
import * as THREE from 'three';
import {Sound} from 'isle/sound.js';
import {word, shuffle, talk, near} from './ui.js';
export const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), jit = k => (Math.random() - .5) * 2 * k, sum = a => a.reduce((x, y) => x + y, 0);
// a new question must not be one of the last four
export const fresh = (f, hist, key) => {let q, m = 0; do q = f(); while (hist.slice(-4).some(h => key(h) === key(q)) && m++ < 40); return q};
// n different numbers from a to b; gap: the biggest and the smallest must stand alone
export const nums = (n, a, b, o = {}) => {let L, m = 0; do {L = Array.from({length: n}, () => rnd(a, b)); const s = [...L].sort((x, y) => x - y); if (o.any || (new Set(L).size === n || o.tie && s[n - 1] !== s[n - 2] && s[0] !== s[1])) return L} while (m++ < 400); return shuffle(Array.from({length: n}, (_, i) => a + i))};
export {word, shuffle, talk, near, Sound, THREE};
export const three = (n, first = [], lo = 0) => {const a = [n]; for (const v of [...first, ...shuffle([n - 1, n + 1]), n + 2]) if (a.length < 3 && v >= lo && !a.includes(v)) a.push(v); return shuffle(a)}, STAR = '<small>⭐ Challenge</small><br>', cap = t => t[0].toUpperCase() + t.slice(1);
