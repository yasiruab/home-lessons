// How each world looks and feels when you land on it. Gravity (g, in m/s²) and the thickness of the air are the real ones.
const airless = {hemi: [0x8fa8d8, 0x6e6a66, .42], sun: [0xfff6e6, 3.7], hill: 1, amp: 1, cr: 1};
export const WORLDS = {
  moon: {...airless, g: 1.62, soil: ['#b4b2ae', '#77747a', '#dfdcd6'], tint: [1, .985, .965], rock: 0xa6a29d, boulder: 0xd3cfc8, dust: 0xb9b5ae, far: 'earth', prints: 1},
  mercury: {...airless, g: 3.7, top: .95, soil: ['#b09d8a', '#6f6156', '#d9cabb'], tint: [.98, .93, .87], rock: 0x8f7f70, boulder: 0xc4b3a0, dust: 0xb5a493, sunK: 2.7, sun: [0xfff2dc, 5], shade: 1, hill: 1.1, track: 'rgba(52,42,36,.6)'},
  mars: {g: 3.71, top: .95, air: 1, amp: 1, cr: .55, hill: .16, soil: ['#c4662f', '#8a3f1a', '#e09a62'], tint: [1, .97, .95], rock: 0x9a4a22, boulder: 0xb8683a, dust: 0xe0955a, sun: [0xffe4c4, 3], hemi: [0xf4c08c, 0x9a5a34, 1.05], skies: ['#b06a3a', '#e0a06a', '#f3cfa0'], fog: [0xf0c493, 160, 1500], far: 'mountain', mw: 420, mh: 150, mc: 0xb4694a, mx: -130, sunK: .55, track: 'rgba(92,40,16,.6)', track2: 'rgba(232,160,110,.5)'},
  venus: {g: 8.87, air: 3, amp: .8, cr: .12, hill: .1, soil: ['#a8622a', '#6b3614', '#d08a44'], tint: [1, .95, .85], rock: 0x7c4620, boulder: 0x9a5c2c, dust: 0xd9a055, sun: [0xffd08a, 1.7], hemi: [0xffcf80, 0x8a4a1c, 1.6], skies: ['#c98a2c', '#e5ae4e', '#f2cf86'], fog: [0xe9b862, 70, 1150], far: 'mountain', mw: 400, mh: 190, mc: 0x8a4a22, mx: 40, lava: 1, sunK: 0},
  asteroid: {...airless, g: .06, amp: 1.5, cr: .8, hill: .35, soil: ['#857a70', '#4a423c', '#b5a99c'], tint: [.95, .9, .85], rock: 0x6f655c, boulder: 0x8c8176, dust: 0xa89c90, rocks: 900, sunK: .6},
  comet: {...airless, g: .04, amp: 1.6, cr: .9, hill: .5, soil: ['#6b6d72', '#37393e', '#c9d6e2'], tint: [.92, .95, 1], rock: 0x4c4f56, boulder: 0xb9cbd8, dust: 0xcfe2f2, rocks: 700, jets: 1, sunK: .8},
  europa: {...airless, g: 1.31, amp: .7, cr: .12, hill: .3, soil: ['#e4ecf3', '#b58f78', '#ffffff'], tint: [1, 1, 1.02], rock: 0xdce9f4, boulder: 0xcfe2f0, dust: 0xeaf4fc, far: 'jupiter', sunK: .4, rough: .55, sun: [0xfff6e6, 2.7]},
  titan: {g: 1.35, air: 2, amp: .55, cr: 0, hill: .12, soil: ['#96683a', '#5f3d1c', '#c59256'], tint: [1, .95, .88], rock: 0xb59a7a, boulder: 0xc9ae8c, dust: 0xd9a868, sun: [0xffc070, 1.2], hemi: [0xffb858, 0x7a4c20, 1.5], skies: ['#b8701c', '#dc9634', '#eeb35a'], fog: [0xe2a040, 50, 760], sunK: 0, lake: -.6},
  earth: {g: 9.8, air: 3, sea: 1, amp: 0, cr: 0, hill: 0, dust: 0xffffff, skies: ['#2f8fe0', '#74c0fc', '#d3eefc'], fog: [0xcfeafa, 200, 1300]}
};
// how far away each place is, for the distance counter: [number, unit]
export const FAR = {iss: [400, 'km'], moon: [384000, 'km'], venus: [41, 'million km'], mercury: [77, 'million km'], sun: [150, 'million km'], mars: [55, 'million km'], asteroid: [180, 'million km'], jupiter: [590, 'million km'], europa: [590, 'million km'], saturn: [1200, 'million km'], titan: [1200, 'million km'], uranus: [2600, 'million km'], neptune: [4300, 'million km'], pluto: [4300, 'million km'], comet: [510, 'million km'], meteor: [400, 'km'], hubble: [500, 'km'], polaris: [430, 'light years'], orion: [550, 'light years'], nebula: [1300, 'light years'], milkyway: [100000, 'light years'], andromeda: [2500000, 'light years'], blackhole: [1560, 'light years'], earth: [400, 'km']};
// which pictures each trip needs, so nothing extra is loaded
export const TEX = {moon: ['moon', 'earth'], iss: ['earth'], hubble: ['earth', 's_pillars', 's_galaxy', 's_cluster'], earth: ['earth', 'asia', 'cyclone'], meteor: ['earth'], europa: ['europa', 'jupiter', 'ice'], titan: ['titan', 'saturn', 'rings'], saturn: ['saturn', 'rings'], jupiter: ['jupiter', 'io'], neptune: ['neptune', 'grey'], uranus: ['uranus', 'grey'], pluto: ['pluto', 'grey'], asteroid: [], comet: [], nebula: ['s_nebula'], milkyway: ['s_galaxy'], andromeda: ['s_andromeda', 's_galaxy'], blackhole: ['disc', 'halo'], polaris: ['polaris'], orion: ['betelgeuse'], sun: ['sun'], venus: ['venus'], mars: ['mars'], mercury: ['mercury']};
// the driving trips: where each sample waits (the order puts ice in the deep crater) and a hint for the arrow
export const DRIVE = {
  moon: {order: [0, 1, 3, 2], col: [0x3c4150, 0xf4f1ea, 0xff8a1f, 0x9fa3ad], hint: ['a dark rock on the plain', 'up on the big boulder: jump!', 'deep in the big crater', 'beside some old footprints']},
  mars: {order: [0, 1, 3, 2], col: [0xd9581c, 0xc89a72, 0xdff3ff, 0x4a68d0], hint: ['a pile of red dust', 'up on the big boulder: jump!', 'deep in the big crater', 'some tiny round stones']},
  mercury: {order: [0, 1, 3, 2], col: [0x7a624c, 0xdfe6ee, 0xcfeeff, 0x4a5058], hint: ['a rock out in the sunshine', 'up on the big boulder: jump!', 'in the dark, shady crater', 'a dark rock on the plain']}
};
// what Nova says after a good landing
export const LANDED = {
  moon: 'In 1969 the Apollo 11 astronauts were the first people to walk on the Moon.', mercury: 'Mercury is the smallest planet. The Sun looks nearly three times wider here than it does from Earth!',
  mars: 'The thin air could only slow you a little, so you needed your engine too. That is how real Mars rovers land.', venus: 'The thick air pushed hard against your parachute. Air resistance did most of the work!',
  asteroid: 'You weigh almost nothing here. One big jump and you would float right off into space!', comet: 'Your harpoon is holding on tight, so you will not bounce off.', europa: 'Look up: that giant striped planet is Jupiter! Under your feet is ice many kilometres thick.',
  titan: 'Thick air and weak gravity: your parachute did all the work. A real probe called Huygens landed here in 2005.', earth: 'Air resistance slowed you down, and the soft sea did the rest. Welcome home!'
};
