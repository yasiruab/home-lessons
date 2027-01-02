// Ella's River Rescue: longer and taller, blocks and rulers, heavier and lighter, full and empty. Four parts build a ranger station, and then he bridges a river.
import {lesson} from 'adv/core.js';
import {THREE} from 'adv/base.js';
import {makeElla} from 'labs/chars.js';
import {makeLand, groundY, world} from './world.js';
import {makeLong, makeBlocks} from './long.js';
import {makeHeavy, makeFull} from './heavy.js';
import {river} from './river.js';
const guide = () => {const e = makeElla(), g = new THREE.Group(); e.scale.setScalar(.86); g.add(e); g.pose = (t, o) => e.pose(t, Math.max(o.cheer || 0, (o.wave || 0) * .5)); return g};
lesson({name: 'rescue', guide, makeLand, groundY, world, parts: [makeLong, makeBlocks, makeHeavy, makeFull], adventure: river, last: 'river', end: '🌉', homeBtn: '📏 My station', guests: ['koala', 'puppy', 'bunny'],
  text: {hello: 'Rangers measure everything!', start: 'Help Ella to build a ranger station. Learn to measure, and win it piece by piece!', pieces: 'station pieces', next: 'Win the next piece.', ready: 'Your station is ready!', goLast: 'The river is high. The animals need bridges!', star: 'You are a Measuring Champion!', locked: 'opens when your station is ready'},
  facts: {long: 'The longest snake is the reticulated python. It can be longer than a big car!', blocks: 'Long ago people measured with their feet and hands. But not all feet are the same size!', heavy: 'One elephant is as heavy as about four cars!', full: 'A thirsty elephant can drink a whole bathtub of water in a few minutes!', river: 'Elephants are very good swimmers. They use their trunk like a snorkel!'},
  friend: {id: 'bison', hi: 'A <b>bison</b> comes to live near your station! It is the heaviest land animal in North America.', say: 'A bison comes to live near your station! It is the heaviest land animal in North America.'}});
