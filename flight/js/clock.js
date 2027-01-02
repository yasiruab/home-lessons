// Time helpers, a dark digital clock for the deck, and a clock with buttons that she sets herself.
import {board} from 'adv/base.js';
import {Sound} from 'adv/kit.js';
export const DAY = 1440, md = (a, n = DAY) => ((a % n) + n) % n, pad = n => String(n).padStart(2, '0');
export const h24 = m => {m = md(m); return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`}, h12 = m => {m = md(m); const h = Math.floor(m / 60); return `${h % 12 || 12}:${pad(m % 60)} ${h < 12 ? 'am' : 'pm'}`};
export const dur = m => {const h = Math.floor(m / 60), k = Math.round(m % 60); return [h ? `${h} hour${h > 1 ? 's' : ''}` : '', k || !h ? `${k} minute${k === 1 ? '' : 's'}` : ''].filter(Boolean).join(' ')};
export const d1 = v => (Math.round(v * 10) / 10).toFixed(1);
export const digi = (t, o = {}) => board(t, {w: 2.5, h: .95, px: 420, size: 118, bg: '#2b1040', ink: '#ffe066', line: '#ff6fa8', side: 0xff6fa8, dy: 5, ...o});
// fmt turns minutes into the words on the clock; right is for the test robot
export const setClock = (S, U, start, fmt, right, o = {}) => S.hold(ok => {let v = start; const w = document.createElement('div'); w.className = 'clk'; const out = document.createElement('output'); out.setAttribute('aria-live', 'polite'); const show = () => {out.textContent = fmt(v); if (o.change) o.change(v)}, mv = (k, t, l) => U.btn(t, 'jmp', () => {Sound.start(); v = md(v + k); Sound.fx(k > 0 ? 'place' : 'take'); show()}, l), end = () => {w.querySelectorAll('button').forEach(b => {b.disabled = true}); ok(v)}; const big = o.big || 60, sm = o.small || 5; w.append(mv(-big, o.bigT ? '− ' + o.bigT : '−1 hour'), mv(-sm, `−${sm} min`), out, mv(sm, `+${sm} min`), mv(big, o.bigT ? '+ ' + o.bigT : '+1 hour'), U.btn(o.done || '✔ Done', 'go', end)); show(); U.ctl(w); window.__auto = good => {v = good ? right : md(right + 60); show(); end()}});
