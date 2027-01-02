// Bolt's Body Trip: organs, teeth, staying healthy, feeling ill. Four parts build a tiny ship, and then it flies through Gogo the giant.
import {lesson} from 'adv/core.js';
import {makeLand, groundY, world} from './world.js';
import {makeOrgans} from './organs.js';
import {makeTeeth} from './teeth.js';
import {makeHealthy} from './healthy.js';
import {makeIll} from './ill.js';
import {trip} from './trip.js';
lesson({name: 'body', makeLand, groundY, world, parts: [makeOrgans, makeTeeth, makeHealthy, makeIll], adventure: trip, last: 'trip', end: '🚀', homeBtn: '🚀 My tiny ship', guests: ['monkey', 'bunny', 'puppy', 'owl'],
  text: {hello: 'Meet Gogo the giant!', start: 'You can look inside him! Learn about the body and win four parts of a tiny ship. Then you fly inside!', pieces: 'ship parts', next: 'Win the next part.', ready: 'Your tiny ship is ready!', goLast: 'Gogo is ill. Fly inside and catch the germs!', star: 'You are a Body Doctor!', locked: 'opens when your ship is ready'},
  facts: {organs: 'Your heart beats about 100 thousand times every day, and it never stops to rest!', teeth: 'Children have 20 milk teeth. Later they fall out, and bigger teeth grow.', healthy: 'When you sleep, you grow a little bit taller!', ill: 'A sneeze can fly across a whole room!', trip: 'If you could pull your intestines straight, they would be longer than a car!'},
  friend: {id: 'monkey', hi: 'A <b>toque macaque</b> jumps in! These monkeys live only in <b>Sri Lanka</b>. Their hair looks like a little cap.', say: 'A toque macaque jumps in! These monkeys live only in Sri Lanka. Their hair looks like a little cap.'}});
