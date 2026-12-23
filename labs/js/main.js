import {R, host, $, el, TEST, Sound, hush, say} from './common.js';
import * as forces from './forces.js';
import * as magnets from './magnets.js';
const LABS = {forces: {m: forces, title: 'Forces lab', who: 'nova', tabs: [['drop', '🪶 Drop tower'], ['chute', '🪂 Parachute'], ['ramp', '🚗 Ramp']],
  tips: {drop: ['<b>Ask first:</b> “Is it because it’s heavier, or because of the air?” Then pump out the air and drop the same two things again.', 'The red arrow is gravity and the blue arrow is air resistance. Pause and ask what it means when they are the same length: the forces balance, so the speed stays the same.', '<b>Stage 5:</b> 5Pf.01, 5Pf.02 and 5Pf.03. Balanced forces and mass are a step ahead, towards Stage 6.'], chute: ['Start with no parachute. Then ask her to change the size a little at a time and find the smallest one that works.', 'Try the Moon with the biggest parachute before you talk about why. Real Moon landers use rockets because there is no air.', 'The dashed green line on the graph is the safe speed. A flat line means the forces are balanced.'], ramp: ['The lab notices when two things change at once and says it is not a fair test. Let her find that out for herself.', 'Ask: “What did you change? What did you measure? What did you keep the same?”', 'Ask her to guess the next distance from the results table before each roll.']},
  model: 'Falling is worked out from real gravity, air density and air resistance. Things are drawn bigger than real life so the arrows are easy to see. The ramp uses made-up friction values and leaves out air resistance, so real toy cars will give different distances.'},
 magnets: {m: magnets, title: 'Magnet playground', who: 'bolt', tabs: [['train', '🚂 Magnet train'], ['car', '🚗 Magic car'], ['hunt', '🧲 Magnet hunt']],
  tips: {train: ['Let him play first. Then ask: “Which colours pull together? Which colours push away?”', 'Turn on the iron filings and ask where the pull looks strongest. It is at the two ends, called the poles.', '<b>Words to use:</b> north, south, attract, repel. <b>Objectives:</b> 3Pe.01 and 3Pe.02.'], car: ['Ask: “How can the magnet move the car when they never touch?” Magnets pull through wood.', 'Try the weak magnet, then the thick table. Ask what changed: the pull is smaller with a weaker magnet, or when the magnet is further away.', 'Try it at home with a fridge magnet, a paper clip and a sheet of card.'], hunt: ['Ask him to say why before he taps each guess.', 'The big surprise is that not all metals stick. Magnets pull iron and steel, but not aluminium, brass, gold or copper.', '<b>Objectives:</b> 1Pe.02 and 3Pe.03.']},
  model: 'The poles push and pull with a real rule: the force gets weaker with distance. The wagons stay on a track so the magnets can’t spin round, as loose magnets would. Some real stainless steel does not stick to magnets.'}};
let cur = null, id = null, last = 0, T = 0, slow = 0, frames = 0, pr = Math.min(devicePixelRatio || 1, 2);
const size = () => {if (!cur) return; const s = $('#stage'), w = s.clientWidth, h = s.clientHeight; if (!w || !h) return; R.setPixelRatio(TEST ? 1 : pr); R.setSize(w, h, false); cur.resize(w / h)};
new ResizeObserver(size).observe($('#stage'));
function tabs() {$('#tabs').replaceChildren(...LABS[id].tabs.map(([k, n]) => {const b = el('button', {type: 'button', textContent: n}); b.setAttribute('aria-pressed', cur.S.tab === k); b.onclick = () => {hush(); cur.tab(k); tabs(); notes()}; return b}))}
function notes() {const L = LABS[id]; $('#dadT').innerHTML = '<ul>' + L.tips[cur.S.tab].map(t => `<li>${t}</li>`).join('') + `</ul><p><b>How real is it?</b> ${L.model}</p>`}
function open(k, push = true) {
  close(); id = k; document.body.className = k; $('#home').hidden = true; $('#lab').hidden = false; $('#title').textContent = LABS[k].title; document.title = LABS[k].title; $('#who').src = LABS[k].who + '.svg'; $('#dad').open = false;
  $('#wait').hidden = false; const go = () => {try {cur = LABS[k].m.mount(); size(); tabs(); notes(); $('#wait').hidden = true; if (TEST) window.LAB = cur} catch (e) {console.error(e); $('#wait').textContent = 'This computer could not show the 3D picture. Please try another browser.'}}; TEST ? go() : requestAnimationFrame(() => setTimeout(go, 30)); if (push) history.replaceState(null, '', '#' + k);
}
function close() {hush(); if (cur) {cur.unmount(); cur = null; document.querySelectorAll('.cf').forEach(e => e.remove())}}
$('#back').onclick = () => {if (host) {hush(); host.back(); return} close(); document.body.className = ''; $('#lab').hidden = true; $('#home').hidden = false; document.title = 'Science Labs'; history.replaceState(null, '', '#')};
document.querySelectorAll('[data-lab]').forEach(b => b.onclick = () => open(b.dataset.lab));
$("#snd").onclick = () => {Sound.on = !Sound.on; Sound.on || hush(); host && host.setSound(Sound.on); paintSnd()};
function paintSnd() {$('#snd').textContent = Sound.on ? '🔊' : '🔇'; $('#snd').setAttribute('aria-label', Sound.on ? 'Turn sound off' : 'Turn sound on')}
paintSnd(); if (host) {$('#back').textContent = '‹ Lesson'; $('#reset').hidden = true}
$('#read').onclick = () => say($('#sayT').innerHTML, true);
$('#reset').onclick = () => cur.miss.reset();
function loop(now) {requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!cur || document.hidden) return; T += dt; cur.frame(dt, T); R.render(cur.scene, cur.cam); // draw fewer dots if the computer is slow
  slow += dt; if (++frames === 50) {if (slow / 50 > .03 && pr > .7) {pr = Math.max(.7, pr * .8); size()} frames = slow = 0}}
if (TEST) {window.__test = true; window.STEP = (s, dt = 1 / 30) => {for (let i = 0; i < s / dt; i++) {T += dt; cur.frame(dt, T)}}; window.DRAW = () => R.render(cur.scene, cur.cam); window.OPEN = k => open(k)} else requestAnimationFrame(loop);
if (LABS[location.hash.slice(1)]) open(location.hash.slice(1), false);
window.READY = true;
