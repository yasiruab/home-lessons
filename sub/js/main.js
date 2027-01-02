// Bolt's Submarine: he measures length, mass and capacity, reads scales, and builds a submarine. Then it dives to 100 metres.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeLength} from './length.js';
import {makeMass} from './mass.js';
import {makeHolds} from './holds.js';
import {makeScales} from './scales.js';
import {makeGuess} from './guess.js';
import {dive} from './dive.js';
lesson({name: 'sub', voice: 'l-sub', makeLand, groundY, world, parts: [makeLength, makeMass, makeHolds, makeScales, makeGuess], adventure: dive, last: 'dive', end: '⚓', homeBtn: '🌊 My harbour', guests: ['seal', 'pelican', 'otter', 'duck', 'parrot'],
  text: {hello: 'Let’s build a submarine!', start: 'Every piece must have the right size. Measure first, then build!', pieces: 'pieces', next: 'Win the next piece.', ready: 'Your submarine is ready!', goLast: 'Now dive down to 100 metres!', star: 'You are a Captain!', locked: 'opens when you have all 5 pieces'},
  facts: {length: 'Long ago, people measured with their hands and feet. But every hand is different! So now we use the same metres and centimetres everywhere.', mass: 'A blue whale is as heavy as about 25 elephants.', holds: 'An elephant can hold about 8 litres of water in its trunk.', scales: 'Divers wear a depth gauge. Its needle shows them how deep they are.', guess: 'Builders always measure two times before they cut once.', dive: 'The deepest place in the sea is about 11 kilometres deep. Two people went there in 1960, in a diving machine called Trieste.'},
  friend: {id: 'spermwhale', hi: 'A <b>sperm whale</b>! It can dive deeper than 1000 metres. You can see sperm whales in the sea near Sri Lanka. It wants to live at your island!', say: 'A sperm whale! It can dive deeper than 1000 metres. You can see sperm whales in the sea near Sri Lanka. It wants to live at your island!'}});
