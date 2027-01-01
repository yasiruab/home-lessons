// The sounds of the garden: glass bells, a little fanfare, and a music-box tune for the kaleidoscope (made up for this lesson).
import {Sound} from 'isle/sound.js';
let ac = null; const ctx = () => {try {ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume()} catch (e) {} return ac};
const note = (f, t, d, v, type = 'sine') => {const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02)};
const bellN = (f, t, v = .06, d = .9) => {note(f, t, d, v); note(f * 2.76, t, d * .4, v * .28); note(f * 5.4, t, d * .16, v * .12)};
const SC = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5];
export const ting = (k = 0) => {if (!Sound.on || !ctx()) return; bellN(SC[Math.min(7, k)], ac.currentTime, .07, .7)};
export const chime = () => {if (!Sound.on || !ctx()) return; const t = ac.currentTime; [0, 2, 4, 5, 7].forEach((k, i) => bellN(SC[k], t + i * .09, .06, .9))};
const E = [[4, 1], [2, 1], [3, 1], [5, 1], [4, 2], [2, 1], [0, 1], [1, 1], [3, 1], [2, 1], [1, 1], [0, 3], [-1, 1], [2, 1], [4, 1], [5, 1], [7, 1], [5, 2], [4, 1], [2, 1], [3, 1], [2, 1], [1, 1], [2, 1], [0, 3], [-1, 1]], B = [261.6, 392, 220, 329.6, 174.6, 261.6, 196, 293.7];
let i = 0, at = 0, beat = 0; export const music = {on: false, play(v) {if (v === music.on) return; music.on = v; if (v && ctx()) at = Math.max(at, ac.currentTime + .1)}, step() {if (!music.on || !Sound.on || !ac) return; if (at < ac.currentTime) at = ac.currentTime + .05; while (at < ac.currentTime + .25) {const [k, n] = E[i], u = .27; if (k >= 0) bellN(SC[k] * 1, at, .040, .8); for (let j = 0; j < n; j++) {if (beat % 2 === 0) bellN(B[(beat >> 2) % 8] * (beat % 4 ? 1.5 : 1), at + j * u, .022, .7); beat++} at += u * n; i = (i + 1) % E.length}}};
