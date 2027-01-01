// Bolt's Animal Band: where a sound comes from, how we make it, and how it gets quieter far away. Five instruments, then a concert.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeWho} from './who.js';
import {makeHow} from './how.js';
import {makeFar} from './far.js';
import {makeTest} from './test.js';
import {makeFind} from './find.js';
import {concert} from './concert.js';
lesson({name: 'band', makeLand, groundY, world, parts: [makeWho, makeHow, makeFar, makeTest, makeFind], adventure: concert, last: 'concert', end: '🎤', homeBtn: '🎵 My band', guests: ['frog', 'monkey', 'owl', 'puppy', 'duck'],
  text: {hello: 'Let’s make an animal band!', start: 'The stage is empty. Learn about sound, and win five instruments.', pieces: 'instruments', next: 'Win the next instrument.', ready: 'Your band is ready!', goLast: 'Now start the big concert!', star: 'You are a Super Musician!', locked: 'opens when you have all 5 instruments'},
  facts: {who: 'A cricket makes its sound with its wings. It rubs one wing over the other!', how: 'The biggest drum in the world is as tall as a house.', far: 'Elephants can hear each other when they are many kilometres apart.', test: 'You see the lightning first, and you hear the thunder later. Light is much faster than sound!', find: 'An owl can find a mouse in the dark, only with its ears.', concert: 'Whales sing under the water. Another whale can hear the song very far away.'},
  friend: {id: 'lyrebird', hi: 'A <b>lyrebird</b> from Australia! It can copy almost every sound: other birds, a camera, even a car alarm. It wants to live at your island!', say: 'A lyrebird from Australia! It can copy almost every sound: other birds, a camera, even a car alarm. It wants to live at your island!'}});
