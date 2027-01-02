// Ella's Zoo Clock: days and times, o'clock, half past, quarter past and quarter to. Four parts build the zoo, and then he feeds all the animals with the giant clock.
import {lesson} from 'adv/core.js';
import {THREE} from 'adv/base.js';
import {makeElla} from 'labs/chars.js';
import {makeLand, groundY, world} from './world.js';
import {makeDays} from './days.js';
import {makeHours} from './hours.js';
import {feast} from './feast.js';
// Ella herself leads this lesson
const guide = () => {const e = makeElla(), g = new THREE.Group(); e.scale.setScalar(.86); g.add(e); g.pose = (t, o) => e.pose(t, Math.max(o.cheer || 0, (o.wave || 0) * .5)); return g};
lesson({name: 'zoo', guide, makeLand, groundY, world, parts: [makeDays, makeHours('oclock'), makeHours('half'), makeHours('quarter')], adventure: feast, last: 'feast', end: '🕰️', homeBtn: '🕒 My zoo', guests: ['bunny', 'koala', 'puppy'],
  text: {hello: "Welcome to Ella's Zoo!", start: 'The animals want to eat at the right time. Learn to read the clock, and build the zoo piece by piece!', pieces: 'zoo pieces', next: 'Win the next piece.', ready: 'Your zoo is ready!', goLast: 'Turn the giant clock and feed everybody!', star: 'You are a Clock Master!', locked: 'opens when your zoo is ready'},
  facts: {days: 'A koala sleeps about 20 hours every day!', oclock: 'The biggest clocks have hands that are longer than a bus!', half: 'A giraffe sleeps only about half an hour a day in the wild.', quarter: 'Elephants eat for about 16 hours every day!', feast: 'Long ago people had no clocks. They looked at the shadow of a stick in the sun.'},
  friend: {id: 'peacock', hi: 'A <b>peacock</b> comes to the party! He opens his shining tail like a fan. Many peacocks live in <b>Yala</b> in Sri Lanka.', say: 'A peacock comes to the party! He opens his shining tail like a fan. Many peacocks live in Yala in Sri Lanka.'}});
