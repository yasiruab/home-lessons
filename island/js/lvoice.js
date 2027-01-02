// The recorded voice of a 3D lesson. voice/<name>.json says in which file each sentence lies: {f: [files], k: {sentence: [file, start, length]}}.
// A sentence with decimals that change is put together from pieces: '~x' is spoken in the middle of a sentence, '^x' at its end.
// What has no recording is read by the computer's voice (other).
import {sents} from './voice.js';
const NU = /\d+(?:\.\d+)?(?: (?:ones?|tenths?|hundredths?|kg|L|litres|kilograms|dollars(?: \d+)?)\b)?/g, cut = x => x.replace(/^[\s.,:;!?]+|[\s.,:;!?]+$/g, '');
export const pieces = s => {const o = []; let i = 0; for (const m of s.matchAll(NU)) {const a = s.slice(i, m.index); if (/[A-Za-z]/.test(a)) o.push(a); o.push(m[0]); i = m.index + m[0].length} const r = s.slice(i); if (/[A-Za-z]/.test(r)) o.push(r); return o.map((x, j) => (j === o.length - 1 ? '^' : '~') + cut(x))};
export const missed = [];
// the recordings for a text, each with the pause after it, or null if one is missing
export const plan = (ix, text) => {const out = []; for (const s of sents(text)) {if (ix[s]) {out.push([ix[s], .22]); continue} const P = pieces(s), K = P.map(p => ix[p] || ix[(p[0] === '~' ? '^' : '~') + p.slice(1)]); if (!/\d/.test(s) || K.some(k => !k)) {missed.push(s); return null} K.forEach((k, i) => out.push([k, i === K.length - 1 ? .22 : .03]))} return out};
export function lessonVoice(name, audio, other) {
  const ROOT = new URL('../../voice/', import.meta.url), files = {}, bufs = new Map(); let ix = null, run = 0, on = [];
  const get = (u, as) => fetch(new URL(u, ROOT)).then(r => {if (!r.ok) throw new Error('voice ' + r.status); return r[as]()}), index = get(name + '.json', 'json').then(j => {ix = j; want(['home', 'all'])}).catch(e => console.warn(e.message));
  // fetch the recordings of these parts before they are needed, one file after the other ('*': all)
  const want = async L => {await null; for (let i = 0; i < ix.f.length; i++) if (L[0] === '*' || L.some(p => ix.f[i] === `${name}-${p}.mp3`)) await file(i).catch(() => {})};
  const file = i => files[i] ||= get(ix.f[i], 'arrayBuffer').catch(e => {delete files[i]; throw e});
  const clip = async (ac, k) => {const id = k.join(); if (bufs.has(id)) return bufs.get(id); const b = await ac.decodeAudioData((await file(k[0])).slice(k[1], k[1] + k[2])), d = b.getChannelData(0); let a = 0, z = d.length - 1; while (a < z && Math.abs(d[a]) < .012) a++; while (z > a && Math.abs(d[z]) < .012) z--; const r = b.sampleRate, c = {b, at: Math.max(0, a / r - .02), len: 0}; c.len = Math.min(b.duration, z / r + .05) - c.at; if (bufs.size > 80) bufs.delete(bufs.keys().next().value); bufs.set(id, c); return c};
  const stop = () => {run++; for (const s of on) try {s.stop()} catch (e) {} on = []; other.stop()};
  return {stop, part: id => index.then(() => ix && want([id])), async say(text) {stop(); if (!text) return; const me = run; await index; if (me !== run) return; const A = audio(), L = ix && plan(ix.k, text); if (!A || !L) {other.say(text); return} if (!L.length) return;
    try {const B = await Promise.all(L.map(([k]) => clip(A.ac, k))); if (me !== run) return; if (A.ac.state === 'suspended') {await Promise.race([A.ac.resume(), new Promise(r => setTimeout(r, 5000))]); if (me !== run || A.ac.state !== 'running') return} let t = A.ac.currentTime + .03; B.forEach((c, i) => {const s = A.ac.createBufferSource(), g = A.ac.createGain(); g.gain.value = A.vol || 1; s.buffer = c.b; s.connect(g).connect(A.out); s.start(t, c.at, c.len); on.push(s); t += c.len + L[i][1]})} catch (e) {console.warn('voice', e.message); if (me === run) other.say(text)}}};
}
