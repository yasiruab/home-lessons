// One puzzle of the lessons on the 3D table. The lesson page (index.html) says which puzzle it is and which pieces are won,
// and keeps every piece that is put in. When the puzzle is finished, the animal walks out of the picture.
import * as THREE from 'three';
import {makeStage, TEST, STOP, std} from './stage.js';
import {makePicture, WIN} from './world.js';
import {needGirl, places} from './pics.js';
import {makeJig} from './jig.js';
import {makeSlide} from './slide.js';
import {makeBlocks} from './blocks.js';
import {makeShow} from './show.js';
import {Snd} from './snd.js';
import {Sound} from 'isle/sound.js';
import {setBase} from 'isle/creatures.js';
import {MORE_FACTS} from 'isle/facts.js';
setBase(window.__isle);
const $ = s => document.querySelector(s), plain = h => h.replace(/<[^>]+>/g, ''), Q = new URLSearchParams(location.search);
let BR = null; try {BR = window.parent !== window && window.parent.__puz || null} catch (e) {}
// without the lesson page (only for trying things): index.html?pic=fox&kind=jig
BR ||= {job: () => ({pid: 'x', pic: Q.get('pic') || 'fox', kind: Q.get('kind') || 'jig', kid: /^[ds]\d+|party/.test(Q.get('pic')) ? 'd' : 'a', cols: +(Q.get('c') || 4), rows: +(Q.get('r') || 3), look: Q.get('look') || 'sea', back: 'Back', fact: ''}), place() {}, board() {}, done: () => ({}), after: () => ({}), go() {}, fail() {}, sound: () => true, setSound() {}};
const D = BR.job(), girl = D.kid !== 'a', S = makeStage($('#c')), X = makeShow(S), films = {}, pics = {};
if (Sound.on !== BR.sound()) Sound.toggle();
document.body.dataset.k = D.look; $('#bBack').textContent = D.back;
// the picture blocks show three other animals too, from other places, always the same three for one puzzle
const others = () => {const P = places(), R = (h => () => (h = Math.imul(h ^ h >>> 15, 2246822519) + 1013904223 | 0, (h >>> 0) / 4294967296))([...D.pid].reduce((a, c) => Math.imul(a, 31) + c.charCodeAt(0) | 0, 7)), used = new Set([P[D.pic]]), L = [], ids = Object.keys(P).filter(k => k !== D.pic); let n = 0; while (L.length < 3 && n++ < 900) {const k = ids[Math.floor(R() * ids.length)]; if (!L.includes(k) && (!used.has(P[k]) || n > 300)) {L.push(k); used.add(P[k])}} return L};
const FACTS = {
  party: ['0.5 is the same as one half.', '0.25 is the same as one quarter.', 'Ten tenths make one whole.'],
  d3: ['One quarter turn is 90 degrees.', 'Two quarter turns make a half turn. That is 180 degrees.', 'Four quarter turns bring you back to the start. That is 360 degrees.'],
  d4: ['The Earth turns round once in 24 hours.', 'It is always night in one half of the world and day in the other half.', 'There are 60 minutes in an hour, not 100. So 1.5 hours is 1 hour and 30 minutes.'],
  d5: ['When you multiply by 10, every digit moves one place to the left.', '10 × 10 × 10 makes 1000.', 'When you divide by 10, every digit moves one place to the right.'],
  d6: ['−5 °C is colder than −2 °C.', 'From −3 °C up to 4 °C is 7 degrees.', 'Zero is not positive and not negative.'],
  d7: ['16 is a square number. It makes 4 rows of 4.', '10 is a triangular number: 1 + 2 + 3 + 4.', 'A prime number has just two factors: 1 and itself.'],
  d8: ['To multiply by 14, multiply by 10 and by 4, and add the two answers.', '4 times 250 makes 1000.', 'When something is left over, look at the story to see if you round up or down.'],
  d9: ['2 + 3 × 4 is 14, because × comes before +.', 'You can multiply in any order. 25 × 17 × 4 is the same as 25 × 4 × 17.', 'From the 1st number to the 10th number there are 9 jumps.'],
  d10: ['3 pies shared by 4 friends is 3/4 of a pie each.', 'To find 3/4 of 20, do 20 ÷ 4 = 5, and then 3 × 5 = 15.', '5 quarters is the same as 1 whole pie and 1 quarter.'],
  d11: ['1 half and 1 quarter make 3 quarters.', 'When you share, the pieces get smaller. Half a jug shared by 3 is 1 sixth each.', 'The ratio 1 : 3 and the ratio 2 : 6 make the same pink.'],
  d12: ['The net of a cube has 6 squares, and there are 11 different nets.', 'An equilateral triangle has 3 equal sides and 3 lines of symmetry.', 'In a mirror pattern, every part has a partner the same distance from the line.'],
  d16: ['Equally likely means the same chance.', 'Unlikely things can still happen.', 'Very many tries come near to what we expect.'],
  d15: ['The mode is the answer that comes most often.', 'To find the median, put the numbers in order and take the middle one.', 'If you ask more people, you get a better picture.'],
  d14: ['Coordinates tell you how far to go across, and then how far to go up.', 'A slide moves a shape, but it does not turn it.', 'Your reflection is just as far from the mirror as you are.'],
  d13: ['Perimeter goes all the way round the edge. Area is the space inside.', 'Two rooms can have the same perimeter, but different areas.', 'An L-shaped room is made of 2 rectangles. Add their areas together!'],
  s2: ['The Sun warms water and turns some of it into water vapour. That is evaporation.', 'Clouds are made of tiny drops of water.', 'When water vapour cools, it turns back into water. That is condensation.'],
  s3: ['Gravity pulls everything towards the centre of the Earth.', 'On the Moon, gravity is about 6 times weaker than on the Earth.', 'When two forces are the same size and pull opposite ways, they are balanced.'],
  s4: ['Every sound starts with something that vibrates.', 'A bigger vibration makes a louder sound.', 'A faster vibration makes a higher sound.'],
  s5: ['The Moon goes round the Earth in about 27 days.', 'The rings of Saturn are made of ice and rock.', 'The Earth takes about 365 days to go round the Sun.'],
  s6: ['Your body needs food from every group.', 'Your small intestine is longer than three of you lying in a line!', 'Fruit and vegetables have fibre, and fibre helps your food move along.'],
  s7: ['A camel’s hump is full of fat, not water.', 'A penguin can’t fly, but its wings make it a super swimmer.', 'Special features that help living things survive are called adaptations.'],
  s8: ['Ice floats because water gets bigger when it freezes.', 'Fish breathe the oxygen that is dissolved in the water.', 'A plastic bottle can stay in the sea for hundreds of years. Let’s use ours again!']};
// --- words on the screen ---
let sayT = 0, J = null, over = false, fact = 0, res = {}; const say = (h, v = true, s = 5) => {const b = $('#say'); b.innerHTML = h; b.hidden = false; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); sayT = s; if (v) Sound.say(plain(h))}, quiet = () => {$('#say').hidden = true; sayT = 0}, ui = {say, quiet}, tools = on => {for (const b of ['#bPeek', '#bHint']) $(b).hidden = !on};
const bar = () => {const el = $('#bar'); el.hidden = !J || J.kind === 'see'; if (!J) return; if (J.kind === 'jig') el.innerHTML = `<b>${J.count()}</b> of ${J.N} pieces`; else if (J.kind === 'slide') el.innerHTML = `<b>${J.moves}</b> ${J.moves === 1 ? 'move' : 'moves'}${D.best ? ` <small>Best: ${D.best}</small>` : ''}`; else if (J.kind === 'blocks') {el.className = 'goal'; el.innerHTML = `<img src="pics/${D.pic}.webp" alt=""><span>Make the ${J.film.pic.D.n}</span>`}};
const film = async k => {pics[k] ||= await makePicture(k); return films[k] ||= S.film(pics[k], S.vw * Math.min(devicePixelRatio || 1, 1.5) > 1000 ? 1280 : 960)};
// a finished puzzle that is opened again to see the animal
function makeSee(f) {const G = new THREE.Group(), card = S.card(f.tex), J = {zq: .13, kind: 'see', cards: [card], film: f, frame: .2, step() {J.look = null}, leave() {}, hint() {}, hide() {G.visible = false}}; S.P.add(G); const m = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w, WIN.h), card); m.position.z = .13; m.receiveShadow = true; G.add(m); J.enter = async () => {S.fit = {x0: -1.78, x1: 1.78, y0: -1.3, y1: 1.3}; S.onsize = () => S.shot(); await S.wait(.9); J.solved()}; return J}
const GO = {jig: 'Drag each piece to its place!', turn: 'Every piece is turned. <b>Tap</b> it for a quarter turn, then drag it.', slide: 'Slide the pieces until the picture is back!', see: ''};
async function open() {const K = D.kind; S.look(D.look); if (/^([ds]\d+|party)$/.test(D.pic)) await needGirl(); const F = []; for (const k of K === 'blocks' ? [D.pic, ...others()] : [D.pic]) F.push(await film(k)); S.films = F; if (D.nm) Object.assign(F[0].pic.D, {n: D.nm, a: 'The ' + D.nm}); for (const f of F) {f.pic.update(.016, {}); f.draw()}
  J = K === 'see' ? makeSee(F[0]) : K === 'blocks' ? makeBlocks(S, F, {goal: 0}) : K === 'slide' ? makeSlide(S, F[0], {b: D.b, m: D.m, K: girl ? 80 : 12, need: girl ? 7 : 4}) : makeJig(S, F[0], {cols: D.cols, rows: D.rows, seed: 5, tabs: D.tabs, placed: D.placed, have: D.have, turn: K === 'turn'});
  if (K === 'blocks') J.film = F[0]; S.frame(J.frame); J.say = say; J.quiet = quiet; J.placed = (k, n, i) => {bar(); if (i !== undefined) BR.place(i)}; J.moved = m => {bar(); if (!J.board().every((t, i) => t === i)) BR.board([...J.board()], m)}; J.solved = () => finish().catch(e => {if (e !== STOP) throw e}); J.empty = empty;
  J.other = f => {say(`You made the <b>${F[f].pic.D.n}</b>! Now make the <b>${F[0].pic.D.n}</b>.`); for (const x of [-1, 0, 1]) S.puff(S.world(x, 0, 1.1), 8, [0xffffff, 0xffe066], {w: .8, d: .8, v: .8, up: 1.3})};
  S.step1.push(J.step); S.flat(); const E = J.enter(); S.shot(true); bar(); S.step(.016); await S.ready(); $('#load').hidden = true; tools(K !== 'see'); Snd.pop(); const go = K === 'blocks' ? `Four animals hide on these blocks. Tap a block to roll it. Make the <b>${F[0].pic.D.n}</b>!` : K === 'jig' && D.placed?.length ? 'Your new pieces are here! Drag them in.' : GO[K]; if (go) say(go, true, 7); if (E) E.catch(e => {if (e !== STOP) throw e})}
const tapped = P => {S.hand = {down() {}, move() {}, up(x, y) {const q = S.ray(x, y).ray, A = P.A, h = A.size[1], c = new THREE.Vector3(A.x, A.up + h * .5, A.z); if (q.distanceToPoint(c) < Math.max(.6, h * .6)) {P.trick(); tell(P)}}, hover() {S.R.domElement.style.cursor = 'default'}}; S.onsize = () => {const e = X.end(); S.K.go = {p: e.p, t: e.t, k: 4}}};
const tell = P => {const F = [...(D.fact ? [D.fact] : []), ...(FACTS[P.id] || MORE_FACTS[P.id] || [P.D.a])], t = F[fact++ % F.length], f = $('#fact'); if (f) f.textContent = t; Sound.say(t)};
const card = (h, btn) => {$('#card').innerHTML = h + `<div class="row">${btn.filter(Boolean).map(([k, t], i) => `<button type="button"${i ? '' : ' class="go"'} data-a="${k}">${t}</button>`).join('')}</div>`; $('#card').hidden = false};
// every piece is in: the prize is saved first, then the ending begins
async function finish() {tools(false); over = true; const P = J.film.pic, W = P.D; if (J.kind !== 'see') res = BR.done(J.moves) || {}; else res = BR.after() || {}; if (J.kind === 'slide' && res.moves) say(res.moves, true, 3); await X.play(J, ui); tapped(P); quiet(); fact = 0;
  card(`<h2>${girl ? D.title : `Hello, ${W.n}!`}</h2><p id="fact"></p>${res.home ? `<p class="home">${res.home}</p>` : ''}<p class="tip">Tap ${girl ? W.n : `the ${W.n}`} for a trick.</p>`, [res.gift && ['back', res.gift], res.next && ['next', '🧩 Next puzzle'], ['again', '✨ See it again'], !res.gift && ['back', D.back]]); tell(P)}
// all the won pieces are in, but the picture is not finished yet
function empty() {tools(false); S.hand = null; Snd.win(); const n = J.N - J.count(); card(`<h2>All your pieces are in!</h2><p>${n} more piece${n === 1 ? '' : 's'} to win. ${D.more}</p>`, [['lesson', '⭐ Win more pieces'], ['back', D.back]]); Sound.say(`All your pieces are in! ${plain(D.more)}`)}
$('#card').onclick = async e => {const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; Snd.pop(); if (a === 'again') {$('#card').hidden = true; S.hand = null; S.onsize = null; X.back(); if (J) {S.step1 = S.step1.filter(f => f !== J.step); J.leave()} J = makeSee(J.film); S.frame(J.frame); S.films = [J.film]; J.solved = () => finish().catch(e => {if (e !== STOP) throw e}); S.step1.push(J.step); S.flat(); J.look = null; const E = J.enter(); S.shot(); E.catch(e => {if (e !== STOP) throw e})} else {hush(); BR.go(a)}};
const hush = () => {S.cut(); try {speechSynthesis.cancel()} catch (e) {}}; $('#bBack').onclick = () => {Snd.pop(); hush(); BR.go('back')};
const peek = on => {if (!J || X.busy || $('#bPeek').hidden) return; X.peek(on, J.film, J.zq + (J.kind === 'jig' ? .02 : 0)); $('#bPeek').classList.toggle('on', on)}; $('#bPeek').addEventListener('pointerdown', e => {e.preventDefault(); peek(true)}); for (const n of ['pointerup', 'pointercancel', 'pointerleave', 'blur']) $('#bPeek').addEventListener(n, () => peek(false)); $('#bPeek').addEventListener('keydown', e => {if (e.key === ' ' || e.key === 'Enter') {e.preventDefault(); peek(true)}}); $('#bPeek').addEventListener('keyup', () => peek(false)); $('#bPeek').addEventListener('contextmenu', e => e.preventDefault());
$('#bHint').onclick = () => {if (J && S.hand) {Snd.pop(); J.hint()}}; const paintS = () => {$('#bSnd').textContent = Sound.on ? '🔊' : '🔇'; $('#bSnd').setAttribute('aria-label', Sound.on ? 'Sound on' : 'Sound off')}; $('#bSnd').onclick = () => {Sound.toggle(); BR.setSound(Sound.on); paintS()}; paintS();
addEventListener('pointerdown', () => {Sound.start(); Snd.wake()}, {capture: true});
addEventListener('keydown', e => {if (e.key === 'Escape') {hush(); BR.go('back'); return} if (e.target.closest && e.target.closest('button') && (e.key === 'Enter' || e.key === ' ')) return; if (J && S.hand && J.key && J.key(e)) e.preventDefault()}); addEventListener('unhandledrejection', e => {if (e.reason === STOP) e.preventDefault()});
// --- every frame: the picture is alive all the time ---
S.step1.push((dt, T) => {if (sayT > 0) {sayT -= dt; if (sayT <= 0) $('#say').hidden = true} X.step(dt, T); if (X.bub) X.bub(); for (const f of S.films) {const P = f.pic, out = X.out === P; P.update(dt, {look: out ? S.cam.position : J && J.look, floor: out ? 0 : undefined, glad: out && X.glad})}});
S.R.domElement.addEventListener('webglcontextlost', e => {e.preventDefault(); if (!over) BR.fail()});
if (TEST) window.T3 = {S, X, D, films, pics, others, get J() {return J}, get over() {return over}}; if (!TEST || !/still/.test(location.search)) S.go();
open().catch(e => {console.error(e); if (e !== STOP) BR.fail(e)});
