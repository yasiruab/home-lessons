// Sprinkles' Ice Palace: negative numbers, for Stage 5 (5Nc.01 and 5Ni.01). Four parts build a palace, and then a dive for pearls.
import {lesson} from 'adv/core.js';
import {guide} from 'cakery/girl.js';
import {makeLand, groundY, world} from './world.js';
import {makeMeet, makeCount} from './meet.js';
import {makeAdd, makeDiff} from './sums.js';
import {dive} from './dive.js';
lesson({name: 'ice', makeLand, groundY, world, guide, parts: [makeMeet, makeCount, makeAdd, makeDiff], adventure: dive, last: 'dive', end: '🦪', homeBtn: '❄️ My palace', guests: ['penguin', 'arctichare', 'puppy'],
  text: {hello: 'Welcome to the ice land!', start: 'Here it is colder than zero. Learn the secrets of negative numbers and build an ice palace, part by part.', pieces: 'palace parts', next: 'Win the next part.', ready: 'Your palace is ready!', goLast: 'Five pearls are hidden in the sea. Take the submarine!', star: 'You are a Below Zero Star!', locked: 'opens when your palace is finished'},
  facts: {meet: 'The coldest place on Earth is Antarctica. Once it was nearly −90 °C there!', count: 'Emperor penguins stand close together to keep warm, and they take turns in the middle.', add: 'The Dead Sea is on land, but its shore is more than 400 metres below the level of the sea.', diff: 'On the Moon it is about 120 °C in the day and −130 °C at night. That is 250 degrees apart!', dive: 'The deepest place in the sea is nearly 11 kilometres down. It is called the Mariana Trench.'},
  friend: {id: 'snowleopard', hi: 'A <b>snow leopard</b> comes to live at your palace! Its thick tail keeps it warm, like a scarf.', say: 'A snow leopard comes to live at your palace! Its thick tail keeps it warm, like a scarf.'}});
