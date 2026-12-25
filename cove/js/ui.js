// The words and buttons on top of the 3D picture. Everything he reads can also be heard.
import {Sound} from 'isle/sound.js';
const $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => {a = [...a]; for (let i = a.length; i-- > 1;) {const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]} return a}, plain = h => h.replace(/<[^>]+>/g, '');
export const ORD = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'], WORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const arrow = d => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ICON = {F: arrow('M16 28V5M7 14l9-9 9 9'), L: arrow('M25 28V17a6 6 0 0 0-6-6H6M14 3L6 11l8 8'), R: arrow('M7 28V17a6 6 0 0 1 6-6h13M18 3l8 8-8 8'), CW: arrow('M8 24a11 11 0 1 1 17-2M29 15l-4 8-8-3'), ACW: arrow('M24 24a11 11 0 1 0-17-2M3 15l4 8 8-3')};
export function makeUI(S) {
  const dock = $('#dock'), qt = $('#qt'), ctl = $('#ctl'), fb = $('#fb'); let said = '', fbT = 0;
  const fit = () => {S.dock = dock.hidden ? 0 : dock.offsetHeight + 14; S.top = $('#top').offsetHeight + 12}; new ResizeObserver(fit).observe(dock); addEventListener('resize', fit);
  const U = {
    clear() {ctl.replaceChildren(); dock.hidden = true; fb.hidden = true; said = ''; fit()},
    // show a line and read it out
    ask(html, say, quiet) {qt.innerHTML = html; said = say || plain(html); ctl.replaceChildren(); dock.hidden = false; fit(); if (!quiet) Sound.say(said, .15)},
    ctl(el) {ctl.replaceChildren(...[].concat(el)); fit()},
    btn(html, cls, f, label) {const b = document.createElement('button'); b.type = 'button'; b.innerHTML = html; if (cls) b.className = cls; if (label) b.setAttribute('aria-label', label); if (f) b.onclick = f; return b},
    // pick one of these answers
    choose: list => S.hold(ok => {const B = list.map(o => {const b = U.btn(o.t, 'opt', () => {Sound.start(); B.forEach(x => {x.disabled = true}); ok(o)}); b.dataset.v = o.v; return b}); U.ctl(B)}),
    mark(right, wrong) {ctl.querySelectorAll('.opt').forEach(b => {b.classList.toggle('yes', b.dataset.v === String(right)); b.classList.toggle('no', b.dataset.v !== String(right))})},
    next: (t = 'Next ➜', cls = 'hot') => S.hold(ok => {const b = U.btn(t, cls, () => {Sound.start(); ok()}); ctl.append(b); fit(); b.focus({preventScroll: true})}),
    say(t, wait) {Sound.say(t, wait)},
    good(t) {fb.className = 'ok'; fb.textContent = t; fb.hidden = false; fbT = 4; Sound.fx('treasure'); Sound.say(t, .3)},
    bad(t) {fb.className = 'no'; fb.innerHTML = t; fb.hidden = false; fbT = 99; Sound.fx('nope'); Sound.say(plain(t), .25)},
    note(t) {fb.className = 'no'; fb.innerHTML = t; fb.hidden = false; fbT = 5},
    hush() {fb.hidden = true},
    meter(n, of, end = '🗺️') {const m = $('#meter'); if (!of) {m.replaceChildren(); return} m.innerHTML = Array.from({length: of}, (_, i) => `<i class="${i < n ? 'on' : ''}">👣</i>`).join('') + `<u>${end}</u>`; m.setAttribute('aria-label', `${n} of ${of} steps`)},
    title(t) {$('#title').textContent = t || ''},
    learnBtn(f) {const b = $('#bLearn'); b.hidden = !f; b.onclick = f || null},
    veil: async f => {const v = $('#veil'); v.style.opacity = 1; await S.wait(.3); await f(); S.step(.016); S.snap(); await S.wait(.05); v.style.opacity = 0},
    fit, praise: () => pick(['Yes!', 'Well done!', 'Great job!', 'You got it!', 'Super!']), tick(dt) {if (!fb.hidden && fbT < 90 && (fbT -= dt) < 0) fb.hidden = true}
  };
  $('#read').onclick = () => {Sound.start(); Sound.say(said)};
  $('#bSnd').onclick = () => {Sound.toggle(); $('#bSnd').textContent = Sound.on ? '🔊' : '🔈'; $('#bSnd').setAttribute('aria-label', Sound.on ? 'Sound on' : 'Sound off')};
  return U}
