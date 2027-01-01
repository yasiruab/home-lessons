// Small helpers for listening questions: a button to hear it again, and the sound as a word when the sound is switched off.
import {Sound, shuffle, cap} from 'adv/kit.js';
import {play} from './snd.js';
// [picture, name, the sound as a word, animal?]
export const SRC = {dog: ['🐕', 'dog', 'Woof! Woof!', 1], cow: ['🐄', 'cow', 'Moo!', 1], lion: ['🦁', 'lion', 'Roar!', 1], frog: ['🐸', 'frog', 'Ribbit!', 1], duck: ['🦆', 'duck', 'Quack!', 1], elephant: ['🐘', 'elephant', 'Toot!', 1], sheep: ['🐑', 'sheep', 'Baa!', 1], pig: ['🐖', 'pig', 'Oink!', 1], rooster: ['🐓', 'rooster', 'Cock-a-doodle-doo!', 1], owl: ['🦉', 'owl', 'Hoo-hoo!', 1], horse: ['🐎', 'horse', 'Neigh!', 1], cat: ['🐈', 'cat', 'Meow!', 1], bee: ['🐝', 'bee', 'Bzzzz!', 1],
  clock: ['⏰', 'clock', 'Tick, tock!', 0], phone: ['☎️', 'telephone', 'Ring, ring!', 0], siren: ['🚒', 'fire engine', 'Nee-naw!', 0], horn: ['🚗', 'car', 'Beep, beep!', 0], train: ['🚂', 'train', 'Choo-choo!', 0], bell: ['🔔', 'bell', 'Ding-dong!', 0], drum: ['🥁', 'drum', 'Boom, boom!', 0], door: ['🚪', 'door', 'Knock, knock!', 0], rain: ['🌧️', 'rain', 'Drip, drop!', 2], clap: ['👏', 'hands', 'Clap, clap!', 2]};
export const KEY = Object.keys(SRC), a_ = n => `${/^[aeiou]/.test(n) ? 'an' : 'a'} ${n}`;
export const word = k => Sound.on ? '' : `<br><small>The sound is off. It goes: <b>${(SRC[k] || ['', '', INS[k] || ''])[2]}</b></small>`;
const INS = {drum: 'boom', guitar: 'twang', xylo: 'ping', trumpet: 'toot-toot', piano: 'plink-plonk', maracas: 'shk-shk', flute: 'tweet-tweet', bell: 'ding-dong', triangle: 'ting'}; export const INW = k => Sound.on ? '' : `<br><small>The sound is off. It goes: <b>${INS[k]}!</b></small>`;
// put a "hear it again" button in front of the answers
export const again = (U, f) => {const b = U.btn('🔊 Again', 'soft again', () => {Sound.start(); f()}, 'hear the sound again'); document.querySelector('#ctl').prepend(b); U.fit()};
export {shuffle, cap, play};
