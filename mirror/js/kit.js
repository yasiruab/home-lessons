// Small helpers that every part uses.
import * as THREE from 'three';
import {Sound} from 'isle/sound.js';
import {word, shuffle, talk, near} from './ui.js';
export const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), jit = k => (Math.random() - .5) * 2 * k, ease = k => k * k * (3 - 2 * k);
// a new question must not be one of the last four
export const fresh = (f, hist, key) => {let q, m = 0; do q = f(); while (hist.slice(-5).some(h => key(h) === key(q)) && m++ < 40); return q};
export {word, shuffle, talk, near, Sound, THREE};
