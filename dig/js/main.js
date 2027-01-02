// Bolt's Dino Dig: rocks, soil and fossils. Four parts build a dig camp, and then he digs up a T. rex.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeSoil} from './soil.js';
import {makeTypes} from './types.js';
import {makeUse} from './use.js';
import {makeFossil} from './fossil.js';
import {museum} from './museum.js';
lesson({name: 'dig', makeLand, groundY, world, parts: [makeSoil, makeTypes, makeUse, makeFossil], adventure: museum, last: 'museum', end: '🦴', homeBtn: '⛺ My dig camp', guests: ['puppy', 'meerkat', 'bunny', 'beaver', 'monkey'],
  text: {hello: 'Welcome to the desert!', start: 'Learn about rocks and fossils, and build your dig camp. Then you dig up a dinosaur!', pieces: 'camp parts', next: 'Win the next part.', ready: 'Your dig camp is ready!', goLast: 'A dinosaur is waiting in the sand!', star: 'You are a Fossil Hunter!', locked: 'opens when your camp is ready'},
  facts: {soil: 'In one handful of soil there are more tiny living things than people on the Earth!', types: 'Pumice comes out of a volcano. Big rafts of pumice can float on the sea for months.', use: 'A blue sapphire from Sri Lanka is in the ring of a princess in England.', fossil: 'Scientists even find fossil dinosaur poo! It shows them what the dinosaurs ate.', museum: 'The biggest T. rex skeletons have more than 200 bones.'},
  friend: {id: 'bactrian', hi: 'A <b>camel with two humps</b>! It lives in the Gobi Desert. There, scientists found many dinosaur bones, and even dinosaur eggs!', say: 'A camel with two humps! It lives in the Gobi Desert. There, scientists found many dinosaur bones, and even dinosaur eggs!'}});
