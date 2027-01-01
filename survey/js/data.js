// Made-up votes for a question, and the words about them.
import {SETS, cap} from './charts.js';
import {pick, rnd, nums, shuffle, sum} from './kit.js';
export const data = (n = 3, a = 1, b = 8, o = {}) => {const s = pick(SETS), L = shuffle(s.L).slice(0, n), v = o.v || nums(n, a, b, o); return {id: s.id, w: s.w, ask: s.ask, rows: L.map(([e, nm], i) => ({e, n: nm, v: v[i]}))}};
export const most = R => R.reduce((a, r, i) => r.v > R[a].v ? i : a, 0), least = R => R.reduce((a, r, i) => r.v < R[a].v ? i : a, 0), total = R => sum(R.map(r => r.v)), key = q => q.ty + ':' + (q.d ? q.d.rows.map(r => r.e + r.v).join() : '') + ':' + (q.i ?? '') + ':' + (q.a ?? '');
// three numbers to choose from: the right one, and what a small slip would give
export const three = (n, first = [], lo = 0) => {const a = [n]; for (const v of [...first, ...shuffle([n - 1, n + 1]), n + 2]) if (a.length < 3 && v >= lo && !a.includes(v)) a.push(v); return shuffle(a)};
export const an = n => n === 1 ? '1 animal' : `${n} animals`, votes = n => n === 1 ? '1 vote' : `${n} votes`, STAR = '<small>⭐ Challenge</small><br>', VOT = ['bunny', 'monkey', 'panda', 'puppy', 'koala', 'penguin', 'duck', 'hedgehog', 'fox', 'kitten', 'raccoon'];
export {cap};
