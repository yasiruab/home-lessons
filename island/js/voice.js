// Bolt and Sprinkles speak with made-up children's voices. Every sentence is a ready recording, so it sounds the same on every computer.
// The recordings lie one behind the other in a few files (voice/*.mp3); voice/index.json says where each sentence is.
const clean = t => String(t).replace(/<[^>]+>/g, '').replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/…/g, '...').replace(/é/g, 'e').replace(/[^A-Za-z0-9\s.,!?':;%-]/g, ' ').replace(/\s+/g, ' ').trim();
// one sentence after the other
export const sents = t => (clean(t).match(/.+?[.!?]+(?=\s+['A-Z0-9]|$)|.+$/g) || []).map(s => s.trim()).filter(s => /[A-Za-z0-9]/.test(s));
export const keyOf = (who, s) => {let h = 2166136261; for (const c of who + '|' + s.toLowerCase()) {h ^= c.charCodeAt(0); h = Math.imul(h, 16777619)} return (h >>> 0).toString(36)};
const ROOT = new URL('../../voice/', import.meta.url); let ix = null, ixP = null; const files = {}, bufs = new Map(); export const missed = [];
const index = () => ixP ||= fetch(new URL('index.json', ROOT)).then(r => {if (!r.ok) throw new Error('voice ' + r.status); return r.json()}).then(j => ix = j).catch(e => {console.warn(e.message); ix = {f: [], k: {}}; return ix});
const file = i => files[i] ||= fetch(new URL(ix.f[i], ROOT)).then(r => {if (!r.ok) throw new Error('voice ' + r.status); return r.arrayBuffer()}).catch(e => {delete files[i]; throw e});
// get a file ready before it is needed, for example the facts of the farm when he walks there
export const ready = async name => {await index(); const i = ix.f.indexOf(name); if (i >= 0) file(i).catch(() => {})};
// the spare voice of the computer: a boy for Bolt, a girl for Sprinkles
const dev = who => {try {const en = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)), boy = who === 'bolt', want = boy ? /(^|[^e])male|daniel|george|ryan|arthur|thomas|alfie|oliver|david|mark|guy|alex|fred/i : /female|libby|sonia|maisie|serena|kate|martha|zira|samantha|karen|aria|jenny|ana/i, ok = en.filter(x => want.test(x.name) && !(boy && /female/i.test(x.name))); return ok.find(x => /GB/i.test(x.lang)) || ok[0] || en.find(x => /GB|AU/i.test(x.lang)) || en[0] || null} catch (e) {return null}}; try {speechSynthesis.getVoices()} catch (e) {}
// who: 'bolt' or 'sprinkles'; audio() gives {ac, out} or null while there is no sound yet
export function makeVoice(who, audio, other) {
  let run = 0, on = []; const stop = () => {run++; for (const s of on) try {s.stop()} catch (e) {} on = []; try {speechSynthesis.cancel()} catch (e) {}};
  const byDevice = text => {if (other) return other(text); try {const u = new SpeechSynthesisUtterance(clean(text)), dv = dev(who); if (dv) u.voice = dv; u.lang = dv ? dv.lang : 'en-GB'; u.rate = 1; u.pitch = 1.6; speechSynthesis.speak(u)} catch (e) {}};
  const clip = async (ac, k) => {const id = k.join(); if (bufs.has(id)) return bufs.get(id); const b = await file(k[0]), a = await ac.decodeAudioData(b.slice(k[1], k[1] + k[2])); if (bufs.size > 60) bufs.delete(bufs.keys().next().value); bufs.set(id, a); return a};
  return {stop, ready, async say(text) {stop(); const me = run, A = audio(), L = sents(text); await index(); if (me !== run || !L.length) return; const K = L.map(s => ix.k[keyOf(who, s)]); const no = L.filter((s, i) => !K[i]); if (no.length || !A) {if (no.length) missed.push(who + ': ' + no.join(' / ')); byDevice(text); return}
    try {const B = await Promise.all(K.map(k => clip(A.ac, k))); if (me !== run) return; if (A.ac.state === 'suspended') {await Promise.race([A.ac.resume(), new Promise(r => setTimeout(r, 5000))]); if (me !== run || A.ac.state !== 'running') return} let t = A.ac.currentTime + .03; for (const b of B) {const s = A.ac.createBufferSource(), g = A.ac.createGain(); g.gain.value = A.vol || 1; s.buffer = b; s.connect(g).connect(A.out); s.start(t); on.push(s); t += b.duration + .06}} catch (e) {console.warn('voice', e.message); if (me === run) byDevice(text)}}};
}
