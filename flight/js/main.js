// Sprinkles' Cake Plane: time for Stage 5 (5Gt.01 to 5Gt.04). Five parts build a pink plane, and then she flies round the world.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {guide} from './girl.js';
import {makeTenth} from './tenth.js';
import {makeJump} from './jump.js';
import {makeFuel} from './fuel.js';
import {makeBoard} from './board.js';
import {makeEarth} from './earth.js';
import {trip} from './trip.js';
lesson({name: 'flight', makeLand, groundY, world, guide, parts: [makeTenth, makeJump, makeFuel, makeBoard, makeEarth], adventure: trip, last: 'trip', end: '🧁', homeBtn: '✈️ My airport', guests: ['bunny', 'kitten', 'redpanda', 'puppy', 'koala'],
  text: {hello: 'Let’s build a cake plane!', start: 'Become a pilot. Learn the secrets of time, and win five parts for your plane.', pieces: 'plane parts', next: 'Win the next part.', ready: 'Your plane is ready!', goLast: 'Now fly your cakes round the world!', star: 'You are a World Pilot!', locked: 'opens when your plane is finished'},
  facts: {tenth: 'A hummingbird beats its wings about 50 times in one second. That is 5 beats in every tenth of a second!', jump: 'The longest flights in the world take more than 18 hours. The pilots take turns to sleep in small beds.', fuel: 'A big plane carries its fuel inside the wings.', board: 'Pilots and airports all over the world use 24-hour time, so nobody mixes up morning and evening.', earth: 'In the space station, astronauts see about 16 sunrises and 16 sunsets every day!', trip: 'The first person to fly alone round the world was Wiley Post, in 1933. It took him more than 7 days.'},
  friend: {id: 'koala', hi: 'A <b>koala</b> is the first customer in Sydney! Koalas sleep up to 20 hours a day, but this one woke up for your cake.', say: 'A koala is the first customer in Sydney! Koalas sleep up to 20 hours a day, but this one woke up for your cake.'}});
