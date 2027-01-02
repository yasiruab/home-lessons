// Sprinkles' Fraction Party: fractions, decimals and percentages, for Stage 5 (5Nf.04, 5Nf.07 and 5Nf.08). Four parts build a party, and then a rainbow water show.
import {lesson} from 'adv/core.js';
import {guide} from 'cakery/girl.js';
import {makeLand, groundY, world} from './world.js';
import {makeTray} from './percent.js';
import {makeMatch, makeComp} from './match.js';
import {show} from './show.js';
lesson({name: 'party', makeLand, groundY, world, guide, parts: [makeTray(0), makeMatch, makeTray(1), makeComp], adventure: show, last: 'show', end: '⛲', homeBtn: '🎈 My party', guests: ['kitten', 'bunny', 'hamster'],
  text: {hello: 'It is party time!', start: 'The guests speak three cake languages: fraction, decimal and per cent. Learn them, and build your party!', pieces: 'party parts', next: 'Win the next part.', ready: 'Your party is ready!', goLast: 'Five fountains need the right amount of water!', star: 'You are the Party Queen!', locked: 'opens when your party is ready'},
  facts: {percent: 'The word per cent comes from Latin. “Centum” means one hundred. A century is 100 years!', match: 'A battery on a phone also speaks per cent: 50% means that it is half full.', ice: 'About 60% of your body is water!', comp: 'Strawberries are about 90% water. Watermelons too!', show: 'The biggest water shows in the world shoot water higher than a building with 40 floors!'},
  friend: {id: 'poodle', hi: 'A <b>poodle</b> wants to come to all your parties! Poodles are very clever dogs, and they love to dance.', say: 'A poodle wants to come to all your parties! Poodles are very clever dogs, and they love to dance.'}});
