// Nova's Space Studio: sound for Stage 5 (5Ps.01 to 5Ps.03). Five parts build a concert stage, and then the band plays.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {guide} from 'force/nova.js';
import {makeVib} from './vib.js';
import {makePitch} from './pitch.js';
import {makeVol} from './vol.js';
import {makeBottles} from './bottles.js';
import {makeChange} from './change.js';
import {concert} from './concert.js';
lesson({name: 'studio', makeLand, groundY, world, guide, parts: [makeVib, makePitch, makeVol, makeBottles, makeChange], adventure: concert, last: 'concert', end: '🎤', homeBtn: '🎵 My studio', guests: ['panda', 'monkey', 'squirrel', 'fox', 'kitten'],
  text: {hello: 'Let’s plan a space concert!', start: 'Turn your sound on! Learn the secrets of sound, and win five things for your stage.', pieces: 'stage parts', next: 'Win the next part.', ready: 'Your stage is ready!', goLast: 'The band is waiting for you!', star: 'You are a Star Musician!', locked: 'opens when your stage is finished'},
  facts: {vib: 'A bee beats its wings about 200 times in one second. That is the buzz you hear!', pitch: 'Bats make sounds that are so high that people cannot hear them.', vol: 'The call of a blue whale can travel for hundreds of kilometres under the sea.', bottles: 'Sound travels more than four times faster in water than in air.', change: 'A piano has more than 200 strings. The long, thick ones are low, and the short, thin ones are high.', concert: 'In real space it is completely silent, because there is no air to carry a sound.'},
  friend: {id: 'owl', hi: 'An <b>owl</b> came to listen! Its feathers are so soft that it flies with almost no sound at all.', say: 'An owl came to listen! Its feathers are so soft that it flies with almost no sound at all.'}});
