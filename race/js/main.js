// Bolt's Big Race: what forces do, and how to choose and test materials. Five parts build a racing car, and then comes the race.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makePush} from './push.js';
import {makeShape} from './shape.js';
import {makeWhy} from './why.js';
import {makeMade} from './made.js';
import {makeTest} from './test.js';
import {big} from './big.js';
lesson({name: 'race', makeLand, groundY, world, parts: [makePush, makeShape, makeWhy, makeMade, makeTest], adventure: big, last: 'big', end: '🏁', homeBtn: '🏁 My race track', guests: ['puppy', 'bunny', 'hedgehog', 'monkey', 'duck'],
  text: {hello: 'Let’s build a racing car!', start: 'Learn about forces and materials, and win five pieces for the car.', pieces: 'pieces', next: 'Win the next piece.', ready: 'Your racing car is ready!', goLast: 'Now drive the big race!', star: 'You are a Race Champion!', locked: 'opens when you have all 5 pieces'},
  facts: {push: 'A rocket pushes its hot gas down. The gas pushes the rocket up, all the way into space!', shape: 'A trampoline stretches when you land on it. Then it jumps back and throws you up again.', why: 'In space there is no air and no rough ground. A ball that you throw there flies on and on!', made: 'People made the first glass from sand more than 4000 years ago.', test: 'Car makers crash real cars into walls, to test them. Dolls sit inside, and they are called crash test dummies.', big: 'The fastest racing cars drive more than 300 kilometres in one hour.'},
  friend: {id: 'mustang', hi: 'A <b>wild horse</b>! Wild horses run together over the wide grass. They can run as fast as a car in the city. It wants to live at your island!', say: 'A wild horse! Wild horses run together over the wide grass. They can run as fast as a car in the city. It wants to live at your island!'}});
