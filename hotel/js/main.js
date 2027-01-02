// Bolt's Animal Hotel: what covers animals, mammals and birds, reptiles, amphibians and fish, insects. Four parts build the floors, and then the lights go out.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeSkin} from './skin.js';
import {makeWarm} from './warm.js';
import {makeCold} from './cold.js';
import {makeInsect} from './insect.js';
import {night} from './night.js';
lesson({name: 'hotel', makeLand, groundY, world, parts: [makeSkin, makeWarm, makeCold, makeInsect], adventure: night, last: 'night', end: '🔦', homeBtn: '🏨 My hotel', guests: ['puppy', 'kitten', 'redpanda'],
  text: {hello: 'Welcome to the animal hotel!', start: 'You are the boss of the hotel. Learn which animals belong together, and build the hotel floor by floor!', pieces: 'floors', next: 'Win the next floor.', ready: 'Your hotel is ready!', goLast: 'The lights go out tonight. Who is lost?', star: 'You are an Animal Expert!', locked: 'opens when your hotel is ready'},
  facts: {skin: 'A polar bear looks white, but its skin under the fur is black!', warm: 'The blue whale is a mammal. Its baby drinks as much milk as a bathtub holds, every day!', cold: 'Some frogs are so small that they can sit on your fingernail!', insect: 'There are more kinds of insects than all other animals together!', night: 'Owls and bats wake up when you go to bed. They can find food in the dark.'},
  friend: {id: 'spinner', hi: 'A <b>spinner dolphin</b> jumps into the pool! It can turn seven times in one jump. And it is a… <b>mammal</b>!', say: 'A spinner dolphin jumps into the pool! It can turn seven times in one jump. And it is a mammal!'}});
