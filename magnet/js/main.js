// Bolt's Magnet Yard: what sticks, which metals, the two ends, pull and push. Four parts build a yard, and then he builds a robot friend.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeStick} from './stick.js';
import {makeMetal} from './metal.js';
import {makeEnds} from './ends.js';
import {makePull} from './pull.js';
import {build} from './build.js';
lesson({name: 'magnet', makeLand, groundY, world, parts: [makeStick, makeMetal, makeEnds, makePull], adventure: build, last: 'build', end: '🤖', homeBtn: '🏗️ My yard', guests: ['squirrel', 'kitten', 'puppy', 'beaver', 'owl'],
  text: {hello: 'Welcome to the magnet yard!', start: 'Learn how magnets work and win four machines. Then you build a robot friend for Bolt!', pieces: 'machines', next: 'Win the next machine.', ready: 'Your magnet yard is ready!', goLast: 'A robot friend is hiding in the junk!', star: 'You are a Magnet Master!', locked: 'opens when you have 4 machines'},
  facts: {stick: 'In a real junkyard, a big magnet crane can lift a whole car!', metal: 'Old steel tins can be melted and made into new things again and again. Even into a bike!', ends: 'The Earth is a giant magnet too! That is why a compass needle points north.', pull: 'Some trains really float on magnets. They never touch the track, and they go faster than a racing car!', build: 'Real robots in factories use magnets to lift heavy steel sheets.'},
  friend: {id: 'tiger', hi: 'A <b>Bengal tiger</b> came to see Magna! Every tiger has its own stripes. No two tigers look the same.', say: 'A Bengal tiger came to see Magna! Every tiger has its own stripes. No two tigers look the same.'}});
