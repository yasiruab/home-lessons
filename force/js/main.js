// Nova's Force Lab: forces and magnets for Stage 5 (5Pf.01 to 5Pf.03, 5Pe.01 to 5Pe.03). Five parts build a space ship, and then she rescues lost satellites with a magnet.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {guide} from './nova.js';
import {makeName} from './name.js';
import {makeArrows} from './arrows.js';
import {makeRub} from './rub.js';
import {makeTest} from './test.js';
import {makePoles} from './poles.js';
import {rescue} from './rescue.js';
lesson({name: 'force', makeLand, groundY, world, guide, parts: [makeName, makeArrows, makeRub, makeTest, makePoles], adventure: rescue, last: 'rescue', end: '🛰️', homeBtn: '🚀 My space yard', guests: ['redpanda', 'kitten', 'owl', 'bunny', 'puppy'],
  text: {hello: 'Let’s build a rescue ship!', start: 'Learn how forces and magnets work, and win five parts for your space ship.', pieces: 'ship parts', next: 'Win the next part.', ready: 'Your rescue ship is ready!', goLast: 'Lost satellites need your help!', star: 'You are a Force Commander!', locked: 'opens when your ship is finished'},
  facts: {name: 'Jupiter pulls more than twice as hard as the Earth. On Jupiter, a 30 kilogram child would feel as heavy as about 75 kilograms here.', arrows: 'When you sit still on a chair, gravity pulls you down and the chair pushes you up. Two forces, and you do not move at all!', rub: 'A gecko can walk on glass. Millions of tiny hairs on its feet hold on to it.', test: 'The Moon has a little iron in its dust. Scientists pulled it out of moon dust with a magnet.', poles: 'The Earth is a giant magnet. That is why a compass needle always points north.', rescue: 'Thousands of satellites fly round the Earth. They bring us TV, maps and the weather report.'},
  friend: {id: 'redpanda', hi: 'A <b>red panda</b> waited here all day. It uses its long tail to keep its balance, and as a warm blanket!', say: 'A red panda waited here all day. It uses its long tail to keep its balance, and as a warm blanket!'}});
