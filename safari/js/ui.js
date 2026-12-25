// The words and buttons on top of the 3D picture. Everything he reads can also be heard.
import {Sound} from 'isle/sound.js';
const $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => {a = [...a]; for (let i = a.length; i-- > 1;) {const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]} return a}, plain = h => h.replace(/<[^>]+>/g, '');
// maths signs are read out as words
export const talk = h => plain(h).replace(/&nbsp;/g, ' ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/−/g, ' take away ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim();
// the numbers as words
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export const word = n => n < 20 ? ONES[n] : n === 100 ? 'one hundred' : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
// "3 lions", "1 lion", "0 lions"
const MANY = {butterfly: 'butterflies', buffalo: 'buffaloes', leopard: 'leopards', flamingo: 'flamingos', rhino: 'rhinos', hippo: 'hippos'}; export const many = (n, nm) => n === 1 ? nm : MANY[nm] || nm + 's';
// three answers: the right number and two near it
export const near = (n, lo = 0, hi = 20, k = 2) => {const c = shuffle([n - 1, n + 1, n - 2, n + 2].filter(v => v >= lo && v <= hi)), a = [n]; for (const v of c) if (a.length <= k) a.push(v); return shuffle(a)};
export function makeUI(S) {
  const dock = $('#dock'), qt = $('#qt'), ctl = $('#ctl'), fb = $('#fb'); let said = '', fbT = 0;
  const fit = () => {document.documentElement.style.setProperty('--dock', (dock.hidden ? 0 : dock.offsetHeight + 14) + 'px'); S.dock = dock.hidden ? 0 : dock.offsetHeight + 14; S.top = $('#top').offsetHeight + 12}; new ResizeObserver(fit).observe(dock); addEventListener('resize', fit);
  const U = {
    clear() {ctl.replaceChildren(); dock.hidden = true; fb.hidden = true; said = ''; fit()},
    // show a line and read it out
    ask(html, say, quiet) {qt.innerHTML = html; said = talk(say || html); ctl.replaceChildren(); dock.hidden = false; fit(); if (!quiet) Sound.say(said, .15)},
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
    meter(n, of, end = '🖼️') {const m = $('#meter'); if (!of) {m.replaceChildren(); return} m.innerHTML = Array.from({length: of}, (_, i) => `<i class="${i < n ? 'on' : ''}">📸</i>`).join('') + `<u>${end}</u>`; m.setAttribute('aria-label', `${n} of ${of} photos done`)},
    // the numbers 5, 6, 7 as big buttons
    nums: list => U.choose(list.map(n => ({t: String(n), v: n})), 'num'),
    // two numbers he can make bigger or smaller: "groups" and "in each group"
    steppers: (list, change) => {const v = list.map(o => o.v), w = document.createElement('div'); w.className = 'steps'; const show = () => w.querySelectorAll('output').forEach((o, i) => {o.textContent = v[i]}); list.forEach((o, i) => {const d = document.createElement('div'); d.innerHTML = `<output>${o.v}</output><small>${o.n}</small>`; const mk = (t, k, l) => U.btn(t, 'stp', () => {const q = Math.max(o.min, Math.min(o.max, v[i] + k)); Sound.start(); if (q === v[i]) {Sound.fx('nope'); return} v[i] = q; Sound.fx(k > 0 ? 'place' : 'take'); show(); change([...v])}, l); d.prepend(mk('−', -1, `fewer ${o.n}`)); d.querySelector('output').after(mk('+', 1, `more ${o.n}`)); w.append(d)}); return S.hold(ok => {w.append(U.btn('✔ Done', 'go', () => {w.querySelectorAll('button').forEach(b => {b.disabled = true}); ok([...v])})); U.ctl(w)})},
    // a slider from 0 to max: he moves it to his guess
    slide: (max, step = 1) => S.hold(ok => {const w = document.createElement('div'), mid = Math.round(max / 2); w.className = 'slide'; w.innerHTML = `<output>?</output><div><input type="range" min="0" max="${max}" step="${step}" value="${mid}" aria-label="My guess"><div class="tk">${Array.from({length: max / (max > 30 ? 10 : 5) + 1}, (_, i) => `<i>${i * (max > 30 ? 10 : 5)}</i>`).join('')}</div></div>`; const I = w.querySelector('input'), O = w.querySelector('output'), go = U.btn('✔ My guess', 'go', () => {if (go.disabled) return; Sound.start(); I.disabled = true; go.disabled = true; ok(+I.value)}); go.disabled = true; let last = -1; const set = () => {go.disabled = false; O.textContent = I.value; if (I.value !== last) {last = I.value; Sound.start(); Sound.fx('place')}}; I.oninput = I.onclick = I.onpointerup = I.onkeyup = set; I.onchange = () => Sound.say(word(+I.value)); w.append(go); U.ctl(w)}),
    // the camera shutter: it closes to a small round hole and then shuts
    iris: (open, s = .45) => {const v = $('#iris'); v.hidden = false; return S.tween(s, k => {const q = open ? k : 1 - k; v.style.setProperty('--r', (q * 75).toFixed(1) + 'vmax'); v.classList.toggle('shut', !open && k >= 1); if (open && k >= 1) v.hidden = true})},
    // what he can see while the shutter is closed: the picture of 10, to help him guess
    dark(src, text) {$('#iris').innerHTML = src ? `<figure class="pol"><div class="im" style="background-image:url(${src})"></div>${text}</figure><b>?</b>` : ''},
    irisOff() {const v = $('#iris'); v.replaceChildren(); v.hidden = true; v.style.setProperty('--r', '75vmax')},
    // a line that gets shorter: how long he can still look
    timer(k) {const t = $('#time'); t.hidden = k === null; if (k !== null) t.firstElementChild.style.transform = `scaleX(${k})`},
    flash() {const f = $('#flash'); f.style.transition = 'none'; f.style.opacity = 1; void f.offsetWidth; f.style.transition = 'opacity .6s'; f.style.opacity = 0; Sound.fx('rattle')},
    title(t) {$('#title').textContent = t || ''},
    learnBtn(f) {const b = $('#bLearn'); b.hidden = !f; b.onclick = f || null},
    veil: async f => {const v = $('#veil'); v.style.opacity = 1; await S.wait(.3); await f(); S.step(.016); S.snap(); await S.wait(.05); v.style.opacity = 0},
    fit, praise: () => pick(['Yes!', 'Well done!', 'Great job!', 'You got it!', 'Super!']), tick(dt) {if (!fb.hidden && fbT < 90 && (fbT -= dt) < 0) fb.hidden = true}
  };
  $('#read').onclick = () => {Sound.start(); Sound.say(said)};
  $('#bSnd').onclick = () => {Sound.toggle(); $('#bSnd').textContent = Sound.on ? '🔊' : '🔈'; $('#bSnd').setAttribute('aria-label', Sound.on ? 'Sound on' : 'Sound off')};
  return U}
