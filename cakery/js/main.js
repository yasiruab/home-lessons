// Sprinkles' Cake Shop: decimals for Stage 5 (5Np.01, 5Np.04, 5Nf.08, 5Nf.09). Five parts build a cake shop, and then it opens.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {guide} from './girl.js';
import {makeTen} from './ten.js';
import {makeHun} from './hun.js';
import {makePrice} from './price.js';
import {makeWeigh} from './weigh.js';
import {makeTill} from './till.js';
import {opening} from './open.js';
lesson({name: 'cakery', voice: 'l-cakery', makeLand, groundY, world, guide, parts: [makeTen, makeHun, makePrice, makeWeigh, makeTill], adventure: opening, last: 'open', end: '🧁', homeBtn: '🏠 My shop', guests: ['bunny', 'koala', 'panda', 'puppy', 'squirrel'],
  text: {hello: 'Let’s open a cake shop!', start: 'The shop is still empty. Learn the secrets of decimals, and win five things for it.', pieces: 'shop parts', next: 'Win the next part.', ready: 'Your cake shop is ready!', goLast: 'Open the doors! Five customers are waiting.', star: 'You are a Star Baker!', locked: 'opens when your shop is finished'},
  facts: {ten: '“Decimal” comes from the Latin word for ten. Our numbers work in tens because we have ten fingers!', hun: 'One metre has 100 centimetres. So 1 centimetre is one hundredth of a metre: 0.01 m.', price: 'Some countries write a comma where we write a decimal point. In France, 2.5 is written 2,5.', weigh: 'Bakers weigh flour because a cup of flour can be light and fluffy, or packed and heavy.', till: 'In Sydney, a price like $2.45 means 2 dollars and 45 cents. One cent is one hundredth of a dollar.', open: 'The oldest cakes were sweetened with honey, because people did not have sugar yet.'},
  friend: {id: 'elephant', hi: 'An <b>elephant</b> heard about your shop! Elephants can eat for 16 hours a day, so please bake a lot.', say: 'An elephant heard about your shop! Elephants can eat for 16 hours a day, so please bake a lot.'}});
