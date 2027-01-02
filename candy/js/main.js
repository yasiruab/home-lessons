// Sprinkles' Candy Factory: times and divided by 10, 100 and 1000, and rounding, for Stage 5 (5Np.02, 5Np.03, 5Np.05). Five parts build a factory, and then a gumball run.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {guide} from 'cakery/girl.js';
import {makeBig} from './big.js';
import {makeSmall} from './small.js';
import {makeDot, makePast} from './dot.js';
import {makeRoll} from './roll.js';
import {gumrun} from './run.js';
lesson({name: 'candy', makeLand, groundY, world, guide, parts: [makeBig, makeSmall, makeDot, makePast, makeRoll], adventure: gumrun, last: 'run', end: '🍭', homeBtn: '🍭 My factory', guests: ['bunny', 'squirrel', 'koala', 'panda', 'puppy'],
  text: {hello: 'Welcome to the Land of Sweets!', start: 'The candy factory is empty. Learn the secrets of 10, 100 and 1000, and win five things for it.', pieces: 'factory parts', next: 'Win the next part.', ready: 'Your factory is ready!', goLast: 'Now build a giant gumball run!', star: 'You are a Candy Master!', locked: 'opens when your factory is finished'},
  facts: {big: 'If you count one number every second, you need more than 16 minutes to reach 1000, and more than 11 days to reach one million!', small: 'Ten millimetres make 1 centimetre, 100 centimetres make 1 metre, and 1000 metres make 1 kilometre.', dot: 'Gummy bears were invented in Germany about 100 years ago.', past: 'A millimetre is one tenth of a centimetre. That is a little thicker than a bank card.', roll: 'Chewing gum can be made from chicle, the sap of a tree that grows in Central America.', run: 'Some people build marble runs that are hundreds of metres long. The ball rolls for many minutes!'},
  friend: {id: 'hedgehog', hi: 'A <b>hedgehog</b> came to see your gumball run! When a hedgehog is frightened, it rolls itself into a ball.', say: 'A hedgehog came to see your gumball run! When a hedgehog is frightened, it rolls itself into a ball.'}});
