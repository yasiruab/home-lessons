// Small helpers that every part uses.
import * as THREE from 'three';
import {Sound} from 'isle/sound.js';
import {word, shuffle, talk, near, many} from './ui.js';
export const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), jit = k => (Math.random() - .5) * 2 * k, T = n => Math.floor(n / 10), O = n => n % 10, round = n => Math.floor((n + 5) / 10) * 10;
// three answers: the right one, and the numbers you get from a small slip (one ten or one block too many or too few). first: slips that must be there
export const opts = (n, first = [], lo = 1, hi = 199) => {const a = [n]; for (const v of [...first, ...shuffle([n + 10, n - 10, n + 1, n - 1])]) if (a.length < 3 && v >= lo && v <= hi && !a.includes(v)) a.push(v); return shuffle(a)};
export const tens = n => n === 1 ? '1 ten' : `${n} tens`, ones = n => n === 1 ? '1 one' : `${n} ones`;
// a new question must not be one of the last three
export const fresh = (f, hist, key) => {let q, m = 0; do q = f(); while (hist.slice(-4).some(h => key(h) === key(q)) && m++ < 40); return q};
export {word, shuffle, talk, near, many, Sound, THREE};
