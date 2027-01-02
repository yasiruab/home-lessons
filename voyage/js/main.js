// Nova's Moon Base: the Earth in space, for Stage 5 (5ESs.01 to 5ESs.03). Five parts build a base on the Moon, and then a voyage to five worlds.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {guide} from 'force/nova.js';
import {makeYear} from './year.js';
import {makeTilt} from './tilt.js';
import {makePlaces} from './places.js';
import {makeMoons} from './moons.js';
import {makeSats} from './sats.js';
import {trip} from './trip.js';
lesson({name: 'voyage', makeLand, groundY, world, guide, parts: [makeYear, makeTilt, makePlaces, makeMoons, makeSats], adventure: trip, last: 'trip', end: '🚀', homeBtn: '🌙 My Moon base', guests: ['owl', 'penguin', 'koala', 'kitten', 'redpanda'],
  text: {hello: 'Welcome to the Moon!', start: 'Learn the secrets of space, and win five things for your Moon base.', pieces: 'parts of your base', next: 'Win the next part.', ready: 'Your base is ready!', goLast: 'Your ship is ready to fly to five worlds!', star: 'You are a Space Explorer!', locked: 'opens when your base is finished'},
  facts: {year: 'You are flying round the Sun right now, at about 30 kilometres in every second!', tilt: 'At the North Pole the Sun does not go down for half a year. And then it is dark for half a year!', places: 'Christmas in Sydney is in the middle of summer, so many families go to the beach.', moon: 'On the Moon you can jump six times as high, because its gravity is weak.', sats: 'The Space Station goes round the Earth about 16 times in one day. The astronauts see 16 sunrises!', trip: 'It would take a real space ship many years to reach Neptune. Voyager 2 needed 12 years!'},
  friend: {id: 'bunny', hi: 'A <b>rabbit</b> lives at your base now! In Sri Lanka, people see a <b>rabbit in the Moon</b>. Look for it at the next full Moon!', say: 'A rabbit lives at your base now! In Sri Lanka, people see a rabbit in the Moon. Look for it at the next full Moon!'}});
