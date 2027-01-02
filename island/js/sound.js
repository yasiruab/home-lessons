// Sounds: real animal recordings (CC0 and public domain, see the credits on the page), waves made in code, and read-aloud facts.
import {CLIPS} from './clips.js';
import {makeVoice, ready} from './voice.js';
import {lessonVoice} from './lvoice.js';
let ac = null, master = null, waveGain = null; const buf = {};
let nextBird = 4, listener = {x: 0, z: 0};
const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer;
// Bolt's own voice, on the island only: ready recordings, and the computer's voice for a sentence that has none. The lessons keep the computer's voice
const PLAIN_ = {stop() {try {speechSynthesis.cancel()} catch (e) {}}, say(text) {try {const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = .9; u.pitch = 1.1; speechSynthesis.speak(u)} catch (e) {}}}; let BV = PLAIN_;
export const Sound = {
  useVoice(who) {BV = makeVoice(who, () => {if (!ac) Sound.start(); return ac && master ? {ac, out: master, vol: 1.15} : null})},
  // a 3D lesson with its own recordings (voice/<name>.json)
  useLesson(name) {BV = lessonVoice(name, () => {if (!ac) Sound.start(); return ac && master ? {ac, out: master, vol: 1.15} : null}, PLAIN_)},
  part(id) {if (this.on && BV.part) BV.part(id)},
  on: true,
  start() {if (!this.on) return; if (ac) {if (ac.state === 'suspended') ac.resume(); return} try {ac = new (window.AudioContext || window.webkitAudioContext)()} catch (e) {return}
    master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
    for (const n in CLIPS) ac.decodeAudioData(bytes(CLIPS[n])).then(b => buf[n] = b).catch(e => console.warn('sound', n, e));
    import('./clips2.js').then(m => {for (const n in m.MORE) ac.decodeAudioData(bytes(m.MORE[n])).then(b => buf[n] = b).catch(e => console.warn('sound', n, e))}).catch(e => console.warn('more sounds', e.message));
    // the sea: soft filtered noise that swells like waves
    const len = ac.sampleRate * 4, nb = ac.createBuffer(1, len, ac.sampleRate), d = nb.getChannelData(0); let last = 0;
    for (let i = 0; i < len; i++) {last = last * .97 + (Math.random() * 2 - 1) * .03; d[i] = last * 3}
    const wave = ac.createBufferSource(); wave.buffer = nb; wave.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    waveGain = ac.createGain(); waveGain.gain.value = 0; wave.connect(f).connect(waveGain).connect(master); wave.start()},
  hush(v) {if (v) {clearTimeout(this.sayT); BV.stop()} if (ac) v ? ac.suspend() : ac.resume()},
  toggle() {this.on = !this.on; if (!this.on) {if (master) master.gain.value = 0; clearTimeout(this.sayT); BV.stop()} else {this.start(); if (master) master.gain.value = .9}},
  // play a recording, quieter and to the side when it is far from Bolt
  play(name, at, o = {}) {if (!ac || !this.on || !buf[name]) return 0; const s = ac.createBufferSource(); s.buffer = buf[name]; s.playbackRate.value = o.rate || 1;
    const g = ac.createGain(), d = at ? Math.hypot(at.x - listener.x, at.z - listener.z) : 0; g.gain.value = (o.vol ?? 1) * Math.max(.05, 1 / (1 + d * d * .004));
    s.connect(g).connect(master); s.start(); return s.buffer.duration / s.playbackRate.value},
  has: n => !!buf[n], dur: n => buf[n] ? buf[n].duration : 0,
  // a heavy foot: a low thump you can also hear on small speakers
  thud(k) {if (!ac || !this.on) return; const t = ac.currentTime, g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(Math.min(.55, k * .8), t + .012); g.gain.exponentialRampToValueAtTime(.001, t + .34); g.connect(master); for (const [f0, f1, v] of [[84, 44, 1], [170, 78, .55]]) {const o = ac.createOscillator(), w = ac.createGain(); w.gain.value = v; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + .2); o.connect(w).connect(g); o.start(t); o.stop(t + .36)}},
  splash() {if (!ac || !this.on) return; const n = ac.sampleRate * .5, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 6);
    const s = ac.createBufferSource(); s.buffer = b; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = .6; const g = ac.createGain(); g.gain.value = .35; s.connect(f).connect(g).connect(master); s.start()},
  // short sounds made in code: place, take, dig, nope, jump, treasure, and the builds
  fx(k) {if (!ac || !this.on) return; const t = ac.currentTime, N = {place: [[330, .07], [440, .07]], take: [[440, .07], [300, .08]], nope: [[180, .14]], jump: [[300, .05], [420, .05], [560, .06]], treasure: [[660, .1], [880, .1], [1100, .1], [1320, .3]], beep: [[700, .08], [900, .1]], bell: [[1568, .14], [2093, .5]], siren: [[700, .25], [500, .25], [700, .25], [500, .25]], fire: [[200, .05], [900, .4]]}[k];
    if (N) {let x = t; for (const [f, d] of N) {const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.18, x); g.gain.exponentialRampToValueAtTime(.001, x + d + .05); o.connect(g).connect(master); o.start(x); o.stop(x + d + .06); x += d} return}
    const L = {dig: .25, roar: 1.1, rumble: 1.8, launch: 2.5, vroom: 1.2, rattle: .6, step: .08}[k]; if (!L) return; const n = Math.floor(ac.sampleRate * L), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let y = 0; const lp = {dig: .5, roar: .05, rumble: .02, launch: .12, vroom: .07, rattle: .8, step: .3}[k]; for (let i = 0; i < n; i++) {y += lp * (Math.random() * 2 - 1 - y); d[i] = y * Math.sin(Math.PI * Math.min(1, i / n * 1.02)) * (k === 'rattle' ? (Math.sin(i * .004) > 0 ? 1 : .1) : 1) * (.6 / Math.sqrt(lp)) * .5} const s = ac.createBufferSource(); s.buffer = b; const g = ac.createGain(); g.gain.value = k === 'step' ? .25 : .7; s.connect(g).connect(master); s.start()},
  // the facts of the animals close by are fetched before he taps one
  near(home) {if (BV !== PLAIN_ && this.on && home !== this.home) {this.home = home; ready(`f-${home}.mp3`).catch(() => {})}},
  say(text, delay = 0) {clearTimeout(this.sayT); BV.stop(); if (!this.on) return;
    this.sayT = setTimeout(() => {if (!this.on) return; BV.say(text)}, delay * 1000)},
  update(dt, ctx) {if (!ac || !this.on) return; listener = ctx.bolt;
    waveGain.gain.value += ((Math.max(0, Math.min(1, 1 - ctx.shore / 16)) * .5 + .03) * (1 + .4 * Math.sin(ctx.T * .9)) - waveGain.gain.value) * Math.min(1, dt * 2);
    nextBird -= dt; if (nextBird < 0) {nextBird = 6 + Math.random() * 10; if (ctx.day > .5) this.play('bird', {x: ctx.bolt.x + 12, z: ctx.bolt.z}, {vol: .3, rate: .9 + Math.random() * .3})}},
};
