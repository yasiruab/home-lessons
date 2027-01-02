// The words and buttons on top of the 3D picture. Everything he reads can also be heard.
import {Sound} from 'isle/sound.js';
const $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => {a = [...a]; for (let i = a.length; i-- > 1;) {const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]} return a}, plain = h => h.replace(/<[^>]+>/g, '');
// maths signs are read out as words
export const talk = h => plain(h.replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g, ' $1 over $2 ')).replace(/Rs 1 coin/g, '1 rupee coin').replace(/Rs (\d+) (coin|note)/g, '$1 rupee $2').replace(/Rs (\d+)\.00/g, '$1 rupees').replace(/Rs 1\b(?!\d)/g, '1 rupee').replace(/Rs (\d+)/g, '$1 rupees').replace(/&nbsp;/g, ' ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/(^|[\s(:,])−(?=\d)/g, '$1negative ').replace(/−/g, ' take away ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim();
// the numbers as words
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export const word = n => n < 20 ? ONES[n] : n === 100 ? 'one hundred' : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
// "3 lions", "1 lion", "0 lions"
const MANY = {butterfly: 'butterflies', buffalo: 'buffaloes', leopard: 'leopards', flamingo: 'flamingos', rhino: 'rhinos', hippo: 'hippos'}; export const many = (n, nm) => n === 1 ? nm : MANY[nm] || nm + 's';
// three answers: the right number and two near it
export const near = (n, lo = 0, hi = 20, k = 2) => {const c = shuffle([n - 1, n + 1, n - 2, n + 2].filter(v => v >= lo && v <= hi)), a = [n]; for (const v of c) if (a.length <= k) a.push(v); return shuffle(a)};
export function makeUI(S) {
  const dock = $('#dock'), qt = $('#qt'), ctl = $('#ctl'), fb = $('#fb'); let said = '', fbT = 0;
  const fit = () => {document.documentElement.style.setProperty('--dock', (dock.hidden ? 0 : dock.offsetHeight + 14) + 'px'); S.dock = dock.hidden ? 0 : dock.offsetHeight + 14; S.top = $('#top').offsetHeight + (innerHeight > 560 ? 62 : 12)}; new ResizeObserver(fit).observe(dock); addEventListener('resize', fit);
  const U = {
    clear() {ctl.replaceChildren(); $('#help').hidden = true; dock.hidden = true; fb.hidden = true; said = ''; fit()},
    // show a line and read it out
    ask(html, say, quiet) {qt.innerHTML = html.replace(/Rs (?=\d)/g, 'Rs\u00a0').replace(/tuk-tuk/g, 'tuk\u2011tuk'); said = talk(say || html); ctl.replaceChildren(); dock.hidden = false; fit(); if (!quiet) Sound.say(said, .15)},
    ctl(el) {ctl.replaceChildren(...[].concat(el)); fit()},
    btn(html, cls, f, label) {const b = document.createElement('button'); b.type = 'button'; b.innerHTML = html; if (cls) b.className = cls; if (label) b.setAttribute('aria-label', label); if (f) b.onclick = f; return b},
    // pick one of these answers
    choose: (list, cls = '') => S.hold(ok => {const B = list.map(o => {const b = U.btn(o.t, 'opt ' + cls, () => {Sound.start(); B.forEach(x => {x.disabled = true}); ok(o)}); b.dataset.v = o.v; return b}); U.ctl(B)}),
    mark(right, wrong) {ctl.querySelectorAll('.opt').forEach(b => {b.classList.toggle('yes', b.dataset.v === String(right)); b.classList.toggle('no', b.dataset.v !== String(right))})},
    next: (t = 'Next ➜', cls = 'hot') => S.hold(ok => {const b = U.btn(t, cls, () => {Sound.start(); ok()}); ctl.append(b); fit(); b.focus({preventScroll: true})}),
    say(t, wait) {Sound.say(talk(t), wait)},
    good(t) {fb.className = 'ok'; fb.textContent = t; fb.hidden = false; fbT = 4; Sound.fx('treasure'); Sound.say(talk(t), .3)},
    bad(t) {fb.className = 'no'; fb.innerHTML = t; fb.hidden = false; fbT = 99; Sound.fx('nope'); Sound.say(talk(t), .25)},
    note(t, big) {fb.className = 'no' + (big ? ' big' : ''); fb.innerHTML = t; fb.hidden = false; fbT = 5},
    hush() {fb.hidden = true},
    meter(n, of, end = '⭐') {const m = $('#meter'); if (!of) {m.replaceChildren(); return} m.innerHTML = Array.from({length: of}, (_, i) => `<i class="${i < n ? 'on' : ''}">⭐</i>`).join('') + `<u>${end}</u>`; m.setAttribute('aria-label', `${n} of ${of} stars won`)},
    // the numbers 5, 6, 7 as big buttons
    nums: list => U.choose(list.map(n => ({t: String(n), v: n})), 'num'),
    // two numbers he can make bigger or smaller: "groups" and "in each group"
    steppers: (list, change) => {const v = list.map(o => o.v), w = document.createElement('div'); w.className = 'steps'; const show = () => w.querySelectorAll('output').forEach((o, i) => {o.textContent = v[i]}); list.forEach((o, i) => {const d = document.createElement('div'); d.innerHTML = `<output>${o.v}</output><small>${o.n}</small>`; const mk = (t, k, l) => U.btn(t, 'stp', () => {const q = Math.max(o.min, Math.min(o.max, v[i] + k)); Sound.start(); if (q === v[i]) {Sound.fx('nope'); return} v[i] = q; Sound.fx(k > 0 ? 'place' : 'take'); show(); change([...v])}, l); d.prepend(mk('−', -1, `fewer ${o.n}`)); d.querySelector('output').after(mk('+', 1, `more ${o.n}`)); w.append(d)}); return S.hold(ok => {w.append(U.btn('✔ Done', 'go', () => {w.querySelectorAll('button').forEach(b => {b.disabled = true}); ok([...v])})); U.ctl(w)})},
    // a line that gets shorter: how long he can still look
    timer(k) {const t = $('#time'); t.hidden = k === null; if (k !== null) t.firstElementChild.style.transform = `scaleX(${k})`},
    title(t) {$('#title').textContent = t || ''},
    learnBtn(f) {const b = $('#bLearn'); b.hidden = !f; b.onclick = f || null},
    veil: async f => {const v = $('#veil'); v.style.opacity = 1; await S.wait(.3); await f(); S.step(.016); S.snap(); await S.wait(.05); v.style.opacity = 0},
    // towers and single blocks for one or two numbers: a picture that helps to work it out
    towers(L, sign = '+') {const C = [['#ffa63d', '#e8740c'], ['#66c0ff', '#1c7ed6']], one = (n, i) => {const T = Math.floor(n / 10), o = n % 10, w = T * 17 + (T && o ? 8 : 0) + Math.ceil(o / 5) * 15, sq = (x, y, k) => `<rect x="${x}" y="${y}" width="12.5" height="12.5" rx="3" fill="${C[i % 2][k < 5 ? 0 : 1]}"/>`; let g = ''; for (let t = 0; t < T; t++) for (let k = 0; k < 10; k++) g += sq(t * 17 + 1, 131 - k * 14, k); for (let k = 0; k < o; k++) g += sq(T * 17 + (T ? 8 : 0) + Math.floor(k / 5) * 15 + 1, 131 - k % 5 * 14, k); return `<figure><svg viewBox="0 0 ${w} 146" width="${w}" height="146" role="img" aria-label="${T} tens and ${o} ones">${g}</svg><figcaption>${n}</figcaption></figure>`}; $('#help').innerHTML = L.map(one).join(`<b>${sign}</b>`); $('#help').hidden = false}, unhelp() {$('#help').hidden = true},
    fit, talk, praise: () => pick(['Yes!', 'Well done!', 'Great job!', 'You got it!', 'Super!']), tick(dt) {if (!fb.hidden && fbT < 90 && (fbT -= dt) < 0) fb.hidden = true}
  };
  $('#read').onclick = () => {Sound.start(); Sound.say(said)};
  $('#bSnd').onclick = () => {Sound.toggle(); $('#bSnd').textContent = Sound.on ? '🔊' : '🔈'; $('#bSnd').setAttribute('aria-label', Sound.on ? 'Sound on' : 'Sound off')};
  return U}
