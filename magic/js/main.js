// Bolt's Magic Show: regular and random, the magic coin, how long things take, and the calendar. Five pieces for the stage, then the show.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makePattern} from './pattern.js';
import {makeChance} from './chance.js';
import {makeUnits} from './units.js';
import {makeCal} from './cal.js';
import {makePlan} from './plan.js';
import {show} from './show.js';
lesson({name: 'magic', makeLand, groundY, world, parts: [makePattern, makeChance, makeUnits, makeCal, makePlan], adventure: show, last: 'show', end: '🎩', homeBtn: '🎪 My stage', guests: ['duck', 'monkey', 'owl', 'parrot', 'kitten'],
  text: {hello: 'Let’s make a magic show!', start: 'The stage is empty. Win five pieces, and plan the day of the show.', pieces: 'pieces', next: 'Win the next piece.', ready: 'Your stage is ready!', goLast: 'Now start the magic show!', star: 'You are a Great Magician!', locked: 'opens when you have all 5 pieces'},
  facts: {pattern: 'A honeycomb is a regular pattern. Bees build the same shape again and again: six sides!', chance: 'No two snowflakes look exactly the same. Nobody can say what the next one will look like.', units: 'A mayfly lives for only about one day. A giant tortoise can live for more than 100 years!', cal: 'February has 28 days. But every fourth year it has 29! That is called a leap year.', plan: 'The moon goes from round to round in about 29 days. Long ago, people made the first months from the moon.', show: 'A real magician never tells how a trick works. They practise one trick hundreds of times.'},
  friend: {id: 'whitetiger', hi: 'A <b>white tiger</b>! White tigers are very, very rare. No two tigers have the same stripes. It wants to live at your island!', say: 'A white tiger! White tigers are very, very rare. No two tigers have the same stripes. It wants to live at your island!'}});
