// Bolt Saves the Bay: how heat and other things change a material for ever, and how people change the world around them. Five parts make a dirty bay clean again.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeCook} from './cook.js';
import {makeSame} from './same.js';
import {makeHarm} from './harm.js';
import {makeBins} from './bins.js';
import {makeHelp} from './helpit.js';
import {clean} from './clean.js';
lesson({name: 'planet', makeLand, groundY, world, parts: [makeCook, makeSame, makeHarm, makeBins, makeHelp], adventure: clean, last: 'clean', end: '🌍', homeBtn: '🏝️ My bay', guests: ['crab', 'turtle', 'duck', 'penguin', 'mouse'],
  text: {hello: 'Let’s save the bay!', start: 'Look how dirty it is! Every part makes one thing good again.', pieces: 'good things', next: 'Make the next thing good.', ready: 'The bay is beautiful!', goLast: 'A storm made the sea dirty again. Take the clean-up boat!', star: 'You are a Hero of the Earth!', locked: 'opens when the whole bay is good'},
  facts: {cook: 'People have cooked with fire for a very, very long time. Even longer than there are houses!', same: 'In some places the ice in Antarctica is more than 4 kilometres thick. And it is all water!', harm: 'A plastic bottle can float in the sea for hundreds of years.', bins: 'You can melt old glass and make a new bottle again and again, for ever.', help: 'One big tree can be the home of hundreds of different animals.', clean: 'There are real boats like this. They fish the rubbish out of rivers, before it gets into the sea.'},
  friend: {id: 'dugong', hi: 'A <b>dugong</b>! People call it the sea cow, because it eats grass under the water. Dugongs live in the sea near Sri Lanka, but there are only a few left. It wants to live at your island!', say: 'A dugong! People call it the sea cow, because it eats grass under the water. Dugongs live in the sea near Sri Lanka, but there are only a few left. It wants to live at your island!'}});
