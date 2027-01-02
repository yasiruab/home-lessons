// Ella's Dino Picnic: halves, half of a group, quarters, making a whole. Four parts fill the picnic, and then the dinosaurs come.
import {lesson} from 'adv/core.js';
import {THREE} from 'adv/base.js';
import {makeElla} from 'labs/chars.js';
import {makeLand, groundY, world} from './world.js';
import {makeCuts} from './cuts.js';
import {makeHalf, makeWhole} from './groups.js';
import {dinos} from './dinos.js';
const guide = () => {const e = makeElla(), g = new THREE.Group(); e.scale.setScalar(.86); g.add(e); g.pose = (t, o) => e.pose(t, Math.max(o.cheer || 0, (o.wave || 0) * .5)); return g};
lesson({name: 'picnic', guide, makeLand, groundY, world, parts: [makeCuts(0), makeHalf, makeCuts(1), makeWhole], adventure: dinos, last: 'dinos', end: '🦖', homeBtn: '🧺 My picnic', guests: ['puppy', 'kitten', 'bunny'],
  text: {hello: "It is picnic day!", start: 'Everyone wants a fair share. Cut real food, share it, and fill the picnic piece by piece!', pieces: 'picnic pieces', next: 'Win the next piece.', ready: 'Your picnic is ready!', goLast: 'Boom, boom! Who smells the food? Giant guests are coming!', star: 'You are a Fair Share Champion!', locked: 'opens when your picnic is ready'},
  facts: {halves: 'Your face has two halves. They look nearly the same, like in a mirror!', group: 'A rabbit’s teeth never stop growing, all its life!', quarters: 'The biggest pizza in the world was as big as a giant swimming pool!', whole: 'A watermelon is nearly all water. That is why it is so juicy!', dinos: 'A T. rex could eat more food in one bite than you eat in a month!'},
  friend: {id: 'axisdeer', hi: 'A <b>spotted deer</b> comes to the picnic! It keeps its white spots all its life. You can see big herds in <b>Yala</b> in Sri Lanka.', say: 'A spotted deer comes to the picnic! It keeps its white spots all its life. You can see big herds in Yala in Sri Lanka.'}});
