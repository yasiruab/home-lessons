// What each of the 24 places is like: the words and the real science, the same as in the earlier game.
export const PL = {
 "iss": {
  "ph": [
   "fly",
   "dock",
   "catch"
  ],
  "hz": "junk",
  "key": "The space station circles the Earth about 16 times a day, and everything inside it floats.",
  "fly": "Lift-off! Hundreds of old satellites and rocket parts circle the Earth. Dodge the space junk and grab fuel on your way up.",
  "dock": {
   "who": "iss",
   "tx": "The space station races round the Earth at about 28,000 km an hour, and so are you. In space there is no air to slow you down: once you start moving, you keep moving until a thruster pushes you the other way. Tap the thrusters gently and dock slowly."
  },
  "catch": {
   "title": "Spacewalk: catch the tools",
   "mode": "float",
   "n": 8,
   "bg": "orbit",
   "tx": "Spacewalk! Your tools are floating away. On the space station everything floats, because the station and everything in it are falling round the Earth together. Catch 8 tools.",
   "good": [
    [
     "🔧",
     "a spanner"
    ],
    [
     "🔩",
     "a bolt"
    ],
    [
     "🪛",
     "a screwdriver"
    ],
    [
     "🧤",
     "a glove"
    ]
   ],
   "fact": "Astronauts tie their tools on with straps, because a dropped tool would float away."
  }
 },
 "moon": {
  "ph": [
   "fly",
   "land",
   "rover"
  ],
  "hz": "rock",
  "key": "The Moon has no air and only one sixth of Earth's gravity.",
  "fly": "Off to the Moon, about 384,000 km away. Watch out for small space rocks!",
  "land": {
   "g": 1.62,
   "air": 0,
   "sky": "#05070f",
   "gr": "#9aa0a6",
   "tx": "The Moon has no air at all. That means a parachute can't slow you down. Use your thrusters to land gently on the pad. Moon gravity is weak, only one sixth of Earth's."
  },
  "rover": {
   "title": "Moon rover: collect rocks",
   "g": 1.62,
   "rock": "#7d8287",
   "sky": "#05070f",
   "gr": "#a3a8ad",
   "far": "earth",
   "tx": "Drive the rover and collect 4 samples. Gravity on the Moon is only one sixth of Earth's, so your rover can jump 6 times higher!",
   "items": [
    [
     "#495057",
     "basalt",
     "Dark basalt was once runny lava, billions of years ago."
    ],
    [
     "#f1f3f5",
     "highland rock",
     "Pale highland rock makes the bright parts of the Moon you see from Earth."
    ],
    [
     "#868e96",
     "moon dust",
     "With no wind or rain, footprints in moon dust last for millions of years."
    ],
    [
     "#f08c00",
     "orange glass beads",
     "Apollo 17 astronauts found orange soil: tiny beads of glass from old volcanoes."
    ]
   ]
  }
 },
 "venus": {
  "ph": [
   "fly",
   "land",
   "photo"
  ],
  "hz": "rock",
  "key": "Venus is the hottest planet, because its thick clouds trap the heat.",
  "fly": "Heading towards the Sun to reach Venus. Grab fuel and dodge rocks!",
  "land": {
   "g": 8.87,
   "air": 3,
   "sky": "#e8b04b",
   "gr": "#b5651d",
   "tx": "Venus has the thickest air of any rocky planet, about 90 times thicker than Earth's. Thick air pushes hard against a parachute. Open it, then land gently."
  },
  "photo": {
   "title": "Venus: photos before the heat wins",
   "scene": "venus",
   "time": 45,
   "heat": true,
   "tx": "It is 465 °C on Venus, hot enough to melt lead! Take 3 photos before your lander overheats. Real Venus landers lasted about 2 hours.",
   "tg": [
    [
     590,
     190,
     "Maat Mons",
     "Maat Mons is a giant volcano. Venus has more volcanoes than any other planet."
    ],
    [
     210,
     385,
     "lava plains",
     "Most of Venus is covered in flat plains of old lava."
    ],
    [
     380,
     70,
     "thick clouds",
     "The clouds are made of sulfuric acid. They trap heat like a thick blanket."
    ]
   ]
  }
 },
 "mercury": {
  "ph": [
   "fly",
   "land",
   "rover"
  ],
  "hz": "flare",
  "key": "Mercury is roasting by day and freezing by night, yet it has ice in its shady craters.",
  "fly": "Mercury is the closest planet to the Sun. Dodge the bursts of hot gas from the Sun!",
  "land": {
   "g": 3.7,
   "air": 0,
   "sky": "#05070f",
   "gr": "#8d7f71",
   "tx": "Mercury has almost no air, so a parachute won't work. Use your thrusters to land on the pad."
  },
  "rover": {
   "title": "Mercury rover: find the ice",
   "g": 3.7,
   "rock": "#6e6258",
   "sky": "#05070f",
   "gr": "#8d7f71",
   "far": "sun",
   "shade": true,
   "tx": "Mercury's days reach 430 °C and its nights fall to −180 °C. Collect 4 samples. The last one is ice, hiding in a crater that never sees the Sun!",
   "items": [
    [
     "#6c5b4b",
     "scorched rock",
     "In the day the ground is hot enough to melt lead."
    ],
    [
     "#adb5bd",
     "shiny impact glass",
     "Space rocks hit so hard that they melt the ground into glass."
    ],
    [
     "#495057",
     "dark rock",
     "Mercury is the smallest planet, only a bit bigger than our Moon."
    ],
    [
     "#d0ebff",
     "ice",
     "Craters near Mercury's poles stay in shadow for ever, so ice never melts there."
    ]
   ]
  }
 },
 "sun": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "flare",
  "key": "The Sun is a star: a huge ball of hot, glowing gas.",
  "fly": "Flying towards the Sun! Dodge the bursts of hot gas. Never look at the real Sun: it can hurt your eyes.",
  "orbit": {
   "v": 190,
   "tx": "Nothing can land on the Sun: it is a ball of hot gas. Get into orbit at a safe distance. The Parker Solar Probe goes round the Sun at up to about 190 km/s, the fastest thing people have ever built!"
  },
  "photo": {
   "title": "Photograph the Sun",
   "scene": "sun",
   "time": 60,
   "tx": "Your probe has a heat shield, so its camera can look at the Sun. Take 3 photos.",
   "tg": [
    [
     300,
     250,
     "sunspots",
     "Sunspots are darker because they are a little cooler than the rest of the Sun."
    ],
    [
     520,
     140,
     "a solar flare",
     "A solar flare is a sudden flash of energy. It can cause the northern lights on Earth."
    ],
    [
     175,
     120,
     "a prominence",
     "A prominence is a huge loop of glowing gas, many times bigger than the Earth."
    ]
   ]
  }
 },
 "mars": {
  "ph": [
   "fly",
   "land",
   "rover"
  ],
  "hz": "rock",
  "key": "Mars is red because its dust is full of iron oxide: rust!",
  "fly": "Off to Mars! The trip takes real rockets about 7 months. Dodge the space rocks!",
  "land": {
   "g": 3.71,
   "air": 1,
   "sky": "#e9a46a",
   "gr": "#c1440e",
   "tx": "Mars has air, but it is very thin: about 100 times thinner than Earth's. A parachute slows you only a little, so you need your thrusters too. That is how real Mars rovers land."
  },
  "rover": {
   "title": "Mars rover: collect samples",
   "g": 3.71,
   "rock": "#8a3a12",
   "sky": "#e9a46a",
   "gr": "#c1440e",
   "far": "olympus",
   "tx": "Drive the rover and collect 4 samples. Mars gravity is about one third of Earth's, so you can jump about 3 times higher.",
   "items": [
    [
     "#c1440e",
     "rusty dust",
     "Mars dust is full of iron oxide, the same stuff as rust. That makes Mars red."
    ],
    [
     "#a87b5a",
     "smooth pebble",
     "Rounded pebbles show that rivers flowed on Mars long ago."
    ],
    [
     "#364fc7",
     "blueberries",
     "The Opportunity rover found tiny round stones nicknamed blueberries."
    ],
    [
     "#e7f5ff",
     "ice",
     "There is frozen water under the surface of Mars."
    ]
   ]
  }
 },
 "asteroid": {
  "ph": [
   "fly",
   "land",
   "catch"
  ],
  "hz": "rock",
  "key": "Asteroids are rocky leftovers from when the planets formed.",
  "fly": "Into the asteroid belt! (In real life the asteroids are very far apart. We put them closer together to make the game harder.)",
  "land": {
   "g": 0.06,
   "air": 0,
   "sky": "#05070f",
   "gr": "#6b5e55",
   "float": true,
   "tx": "An asteroid is so small that its gravity is tiny. You weigh almost nothing here! Touch down very gently: too much thrust and you will drift off into space."
  },
  "catch": {
   "title": "Collect rock samples",
   "mode": "float",
   "n": 8,
   "bg": "rocky",
   "tx": "Puff! A burst of gas stirs up the pebbles, and they float in the tiny gravity. Catch 8 pebbles. The OSIRIS-REx spacecraft really did this on asteroid Bennu.",
   "good": [
    [
     "🪨",
     "a pebble"
    ],
    [
     "🪨",
     "a pebble"
    ],
    [
     "🪨",
     "a pebble"
    ]
   ],
   "fact": "OSIRIS-REx brought pebbles from asteroid Bennu back to Earth in 2023."
  }
 },
 "jupiter": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "rock",
  "key": "Jupiter is the biggest planet, a giant ball of gas.",
  "fly": "Past the asteroid belt to giant Jupiter. Dodge the rocks!",
  "orbit": {
   "v": 42,
   "tx": "Jupiter is a gas giant: there is no solid ground to land on. Its strong gravity means you must go very fast to stay in orbit, about 42 km/s. Brake to just the right speed."
  },
  "photo": {
   "title": "Photograph Jupiter",
   "scene": "jupiter",
   "time": 60,
   "tx": "Take 3 photos of Jupiter and its moons.",
   "tg": [
    [
     470,
     300,
     "the Great Red Spot",
     "The Great Red Spot is a storm wider than the Earth. It has been raging for more than 150 years."
    ],
    [
     300,
     170,
     "cloud belts",
     "The stripes are belts of clouds blown by very strong winds."
    ],
    [
     690,
     110,
     "Io",
     "Io is the moon with the most volcanoes in the solar system."
    ]
   ]
  }
 },
 "europa": {
  "ph": [
   "fly",
   "land",
   "drill"
  ],
  "hz": "ice",
  "key": "Europa hides a salty ocean under its ice.",
  "fly": "Off to Europa, one of Jupiter's moons. Dodge the chunks of ice!",
  "land": {
   "g": 1.31,
   "air": 0,
   "sky": "#05070f",
   "gr": "#dfe7ef",
   "tx": "Europa has no air, so no parachute. Its gravity is weaker than the Moon's. Use your thrusters to land on the pad."
  },
  "drill": {
   "title": "Drill through the ice",
   "tx": "Scientists think there is a salty ocean under Europa's ice, with twice as much water as all of Earth's oceans. Drill down to find it! Drilling makes heat: stop before the drill gets too hot."
  }
 },
 "saturn": {
  "ph": [
   "fly",
   "orbit",
   "catch"
  ],
  "hz": "ice",
  "key": "Saturn's rings are made of billions of chunks of ice.",
  "fly": "Off to Saturn! Dodge the chunks of ice near its rings.",
  "orbit": {
   "v": 25,
   "tx": "Saturn is a gas giant with no ground to land on. Get into orbit: about 25 km/s here. The Cassini spacecraft even flew between Saturn and its rings."
  },
  "catch": {
   "title": "Catch ring ice",
   "mode": "fall",
   "n": 12,
   "bg": "rings",
   "tx": "Saturn's rings are made of ice, from tiny grains to chunks as big as a house. Catch 12 small pieces of ice, and dodge the big chunks!",
   "good": [
    [
     "❄️",
     "an ice grain"
    ],
    [
     "🧊",
     "an ice chunk"
    ]
   ],
   "bad": [
    [
     "🪨",
     "a big chunk",
     "Ouch! Some ring chunks are as big as a house."
    ]
   ],
   "fact": "Saturn's rings are very wide but very thin: in most places, less than a kilometre thick."
  }
 },
 "titan": {
  "ph": [
   "fly",
   "land",
   "catch"
  ],
  "hz": "ice",
  "key": "Titan has thick air and lakes of liquid methane.",
  "fly": "Off to Titan, Saturn's biggest moon. Dodge the ice!",
  "land": {
   "g": 1.35,
   "air": 2,
   "sky": "#e8a33d",
   "gr": "#8a6a3b",
   "tx": "Titan's air is thicker than Earth's and its gravity is weak, so a parachute works brilliantly. The Huygens probe landed here under a parachute in 2005."
  },
  "catch": {
   "title": "Catch methane rain",
   "mode": "fall",
   "n": 12,
   "bg": "titan",
   "slow": true,
   "tx": "On Titan it rains methane, not water! The drops fall slowly, because the air is thick and the gravity is weak. Catch 12 drops.",
   "good": [
    [
     "💧",
     "a methane drop"
    ]
   ],
   "fact": "Titan is the only place apart from Earth with lakes and seas on its surface."
  }
 },
 "uranus": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "ice",
  "key": "Uranus spins on its side, like a rolling ball.",
  "fly": "A long trip to Uranus. Dodge the ice!",
  "orbit": {
   "v": 15,
   "tx": "Uranus is an ice giant, with no solid ground. Get into orbit: about 15 km/s here."
  },
  "photo": {
   "title": "Photograph Uranus",
   "scene": "uranus",
   "time": 60,
   "tx": "Take 3 photos of Uranus and its moon.",
   "tg": [
    [
     400,
     240,
     "blue-green clouds",
     "Methane gas in the air makes Uranus look blue-green."
    ],
    [
     400,
     90,
     "rings on their side",
     "Uranus spins on its side, so its rings go up and down."
    ],
    [
     680,
     360,
     "Miranda",
     "The moon Miranda has a cliff about 20 km high, the tallest known."
    ]
   ]
  }
 },
 "neptune": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "ice",
  "key": "Neptune is the windiest planet.",
  "fly": "All the way to Neptune, the last planet. Dodge the ice!",
  "orbit": {
   "v": 16.6,
   "tx": "Neptune is an ice giant with no ground to land on. Get into orbit: about 16.6 km/s here."
  },
  "photo": {
   "title": "Photograph Neptune",
   "scene": "neptune",
   "time": 60,
   "tx": "Take 3 photos of Neptune and its moon.",
   "tg": [
    [
     330,
     270,
     "the Great Dark Spot",
     "The Voyager 2 spacecraft saw this giant storm in 1989."
    ],
    [
     470,
     170,
     "white clouds",
     "These high clouds are made of frozen methane."
    ],
    [
     690,
     380,
     "Triton",
     "Triton orbits Neptune backwards and has geysers that shoot out gas."
    ]
   ]
  }
 },
 "pluto": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "ice",
  "key": "Pluto is a dwarf planet with a giant heart of ice.",
  "fly": "Past Neptune to Pluto, a dwarf planet. Dodge the ice!",
  "orbit": {
   "v": 0.9,
   "tx": "Pluto is small, so its gravity is weak. You only need less than 1 km/s to stay in orbit, much slower than at Jupiter!"
  },
  "photo": {
   "title": "Photograph Pluto",
   "scene": "pluto",
   "time": 60,
   "tx": "Take 3 photos. The New Horizons spacecraft flew past Pluto in 2015 and saw all of these.",
   "tg": [
    [
     430,
     270,
     "the heart",
     "The heart is a huge plain of frozen nitrogen ice."
    ],
    [
     270,
     190,
     "icy mountains",
     "Pluto's mountains are made of water ice, hard as rock in the cold."
    ],
    [
     680,
     110,
     "Charon",
     "Charon is Pluto's biggest moon, about half as wide as Pluto."
    ]
   ]
  }
 },
 "comet": {
  "ph": [
   "fly",
   "land",
   "catch"
  ],
  "hz": "dust",
  "key": "A comet is a dirty snowball. Its tail always points away from the Sun.",
  "fly": "Chasing a comet! Fly through its dusty tail.",
  "land": {
   "g": 0.04,
   "air": 0,
   "sky": "#05070f",
   "gr": "#4a4a4a",
   "float": true,
   "harpoon": true,
   "tx": "A comet's gravity is so tiny you would bounce off! Land gently, then fire the harpoon straight away to hold on. In 2014 the Philae lander's harpoons didn't fire, and it bounced!"
  },
  "catch": {
   "title": "Catch comet dust",
   "mode": "float",
   "n": 10,
   "bg": "comet",
   "tx": "As the comet warms up near the Sun, jets of gas and dust shoot out. Catch 10 pieces of dust and ice.",
   "good": [
    [
     "❄️",
     "some ice"
    ],
    [
     "🟤",
     "some dust"
    ]
   ],
   "fact": "Near the Sun the ice turns to gas and makes the comet's long tail."
  }
 },
 "meteor": {
  "ph": [
   "fly",
   "orbit",
   "catch"
  ],
  "hz": "meteor",
  "key": "A shooting star is a tiny space rock burning up in Earth's air.",
  "fly": "Fly through a meteor shower! Dodge the space rocks.",
  "orbit": {
   "v": 7.8,
   "img": "earth",
   "tx": "Get into orbit round the Earth: about 7.8 km/s keeps you from falling back down."
  },
  "catch": {
   "title": "Catch space dust",
   "mode": "fall",
   "n": 12,
   "bg": "earthnight",
   "tx": "A shooting star is a space rock, usually smaller than a grain of sand. As it rushes into Earth's air, air resistance makes it so hot it glows. Catch 12 grains before they burn up!",
   "good": [
    [
     "✨",
     "a grain of space dust"
    ]
   ],
   "fact": "Tonnes of space dust fall onto the Earth every day."
  }
 },
 "hubble": {
  "ph": [
   "fly",
   "dock",
   "photo"
  ],
  "hz": "junk",
  "key": "The Hubble Space Telescope sees far into space from above Earth's air.",
  "fly": "Up to the Hubble Space Telescope. Dodge the space junk!",
  "dock": {
   "who": "hubble",
   "tx": "Astronauts flew to Hubble 5 times to fix and upgrade it. Line up and move slowly, because nothing slows you down in space."
  },
  "photo": {
   "title": "Point the telescope",
   "scene": "hubble",
   "time": 60,
   "tx": "Point Hubble at 3 amazing things in the sky and take their photos.",
   "tg": [
    [
     180,
     150,
     "the Pillars of Creation",
     "These towers of gas and dust are where new stars are being born."
    ],
    [
     560,
     130,
     "a spiral galaxy",
     "A galaxy is a family of billions of stars."
    ],
    [
     420,
     360,
     "a star cluster",
     "A star cluster is a crowd of stars that were born together."
    ]
   ]
  }
 },
 "polaris": {
  "ph": [
   "fly",
   "stars",
   "orbit"
  ],
  "hz": "deep",
  "key": "Polaris stays still in the north while the other stars turn around it.",
  "fly": "Pretend warp jump! This is far beyond our solar system: a real rocket would take many thousands of years to get there. Polaris is about 430 light years away.",
  "stars": {
   "title": "Find the Pole Star",
   "sky": "polaris",
   "tx": "Your navigation computer is off! Find Polaris, the Pole Star, to steer by, just like sailors did long ago."
  },
  "orbit": {
   "v": 0,
   "tx": "Polaris is a giant star, much bigger and brighter than the Sun. Get into orbit around it."
  }
 },
 "orion": {
  "ph": [
   "fly",
   "stars",
   "orbit"
  ],
  "hz": "deep",
  "key": "Red stars are cooler. Blue-white stars are hotter.",
  "fly": "Pretend warp jump! This is far beyond our solar system: a real rocket would take many thousands of years to get there. Orion's stars look close together from Earth, but they are really very far apart.",
  "stars": {
   "title": "Find Orion's stars",
   "sky": "orion",
   "tx": "Use your star map to find Orion the Hunter."
  },
  "orbit": {
   "v": 0,
   "tx": "Get into orbit around Betelgeuse. If it took the Sun's place, it would swallow Mercury, Venus, Earth and Mars!"
  }
 },
 "nebula": {
  "ph": [
   "fly",
   "orbit",
   "catch"
  ],
  "hz": "deep",
  "key": "A nebula is a cloud of gas and dust where new stars are born.",
  "fly": "Pretend warp jump! This is far beyond our solar system: a real rocket would take many thousands of years to get there. A nebula is a giant cloud of gas and dust.",
  "orbit": {
   "v": 0,
   "tx": "Get into orbit inside the glowing cloud."
  },
  "catch": {
   "title": "Help a star be born",
   "mode": "float",
   "n": 10,
   "bg": "nebula",
   "tx": "Gravity pulls gas and dust together into clumps, and the clumps can become new stars. Gather 10 clumps of gas.",
   "good": [
    [
     "🫧",
     "a clump of gas"
    ]
   ],
   "fact": "When enough gas is squeezed together, it gets so hot that a new star switches on."
  }
 },
 "milkyway": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "deep",
  "key": "Our Sun is one of more than 100 billion stars in the Milky Way.",
  "fly": "Pretend warp jump! This is far beyond our solar system: a real rocket would take many thousands of years to get there. To see the Milky Way from the outside, you would have to fly far above it.",
  "orbit": {
   "v": 0,
   "tx": "Get into position high above our galaxy."
  },
  "photo": {
   "title": "Photograph our galaxy",
   "scene": "galaxy",
   "time": 60,
   "tx": "This is our home galaxy. Take 3 photos.",
   "tg": [
    [
     400,
     240,
     "the bright middle",
     "The middle is crowded with stars, and a giant black hole sits right at the centre."
    ],
    [
     230,
     330,
     "a spiral arm",
     "The spiral arms are full of stars, gas and dust."
    ],
    [
     555,
     175,
     "our Sun",
     "Our Sun is about halfway out, in a small arm called the Orion Arm."
    ]
   ]
  }
 },
 "andromeda": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "deep",
  "key": "Andromeda is the farthest thing you can see with just your eyes.",
  "fly": "Pretend warp jump! This is far beyond our solar system: a real rocket would take many thousands of years to get there. Andromeda is our nearest big galaxy. Its light takes 2.5 million years to reach us.",
  "orbit": {
   "v": 0,
   "tx": "Get into position to see the whole galaxy."
  },
  "photo": {
   "title": "Photograph Andromeda",
   "scene": "andromeda",
   "time": 60,
   "tx": "Take 3 photos of the Andromeda Galaxy.",
   "tg": [
    [
     400,
     240,
     "the bright core",
     "The core is packed with old stars."
    ],
    [
     245,
     180,
     "a dusty spiral arm",
     "Dark lanes of dust wind through its spiral arms."
    ],
    [
     540,
     330,
     "a small galaxy",
     "Little galaxies travel around Andromeda, like moons around a planet."
    ]
   ]
  }
 },
 "blackhole": {
  "ph": [
   "fly",
   "orbit",
   "photo"
  ],
  "hz": "deep",
  "key": "A black hole's gravity is so strong that not even light can escape.",
  "fly": "Pretend warp jump! This is far beyond our solar system: a real rocket would take many thousands of years to get there. Black holes are very far away. The nearest one we know of is over 1,500 light years away.",
  "orbit": {
   "v": 0,
   "hole": true,
   "tx": "Get into orbit, but don't go too slow! If you fall too close to a black hole, its gravity is so strong that nothing can escape, not even light."
  },
  "photo": {
   "title": "Photograph the black hole",
   "scene": "blackhole",
   "time": 60,
   "tx": "Take 3 photos. In 2019 scientists took the very first photo of a black hole.",
   "tg": [
    [
     400,
     150,
     "the glowing ring",
     "Gas whizzing round the black hole gets so hot that it glows."
    ],
    [
     400,
     240,
     "the dark shadow",
     "The middle is black because light can't escape from it."
    ],
    [
     650,
     90,
     "a jet",
     "Some black holes shoot out jets of particles, faster than anything on Earth."
    ]
   ]
  }
 },
 "earth": {
  "ph": [
   "fly",
   "photo",
   "land"
  ],
  "hz": "junk",
  "key": "Earth's thick air slows a capsule down on its way home.",
  "fly": "Heading home! Dodge the space junk around the Earth.",
  "photo": {
   "title": "Photograph home from space",
   "scene": "earth",
   "time": 60,
   "tx": "Look down at the Earth! Find 3 things and take their photos.",
   "tg": [
    [
     430,
     330,
     "Sri Lanka",
     "Home! Sri Lanka is the teardrop-shaped island at the tip of India."
    ],
    [
     400,
     95,
     "the Himalayas",
     "The Himalayas are the highest mountains on Earth. Their snow shines in the sunlight."
    ],
    [
     590,
     250,
     "a cyclone",
     "A cyclone is a giant swirling storm over the warm sea."
    ]
   ]
  },
  "land": {
   "g": 9.8,
   "air": 3,
   "sky": "#74c0fc",
   "gr": "#1c7ed6",
   "splash": true,
   "tx": "Coming home! Air resistance from Earth's thick air slows the capsule and makes its heat shield glow. Open the parachute, then splash down gently in the sea."
  }
 }
};
export const SPX = {
 "iss": [
  "iss",
  "International Space Station",
  "A satellite built by people. It goes all the way round the Earth about 16 times a day!",
  "Low Earth orbit"
 ],
 "moon": [
  "moon",
  "The Moon",
  "The Moon is Earth's natural satellite. It takes about 27 days to orbit the Earth.",
  "Orbits the Earth"
 ],
 "venus": [
  "venus",
  "Venus",
  "The hottest planet, because its thick clouds trap heat. It also spins backwards!",
  "2nd planet from the Sun"
 ],
 "mercury": [
  "mercury",
  "Mercury",
  "The smallest planet and the closest one to the Sun.",
  "1st planet from the Sun"
 ],
 "sun": [
  "sun",
  "The Sun",
  "The Sun is a star. About 109 Earths would fit side by side across it!",
  "The centre of our solar system"
 ],
 "mars": [
  "mars",
  "Mars",
  "The red planet has the tallest volcano in the solar system, Olympus Mons.",
  "4th planet from the Sun"
 ],
 "asteroid": [
  "asteroid",
  "The asteroid belt",
  "Millions of space rocks orbit the Sun between Mars and Jupiter.",
  "Between Mars and Jupiter"
 ],
 "jupiter": [
  "jupiter",
  "Jupiter",
  "The biggest planet. Its Great Red Spot is a storm wider than the Earth!",
  "5th planet from the Sun"
 ],
 "europa": [
  "europa",
  "Europa",
  "One of Jupiter's moons. Scientists think there is a salty ocean under its ice.",
  "Orbits Jupiter"
 ],
 "saturn": [
  "saturn",
  "Saturn",
  "Saturn's beautiful rings are made of chunks of ice and rock.",
  "6th planet from the Sun"
 ],
 "titan": [
  "titan",
  "Titan",
  "Saturn's biggest moon has a thick orange sky and lakes of liquid methane.",
  "Orbits Saturn"
 ],
 "uranus": [
  "uranus",
  "Uranus",
  "This ice giant spins on its side, like a rolling ball.",
  "7th planet from the Sun"
 ],
 "neptune": [
  "neptune",
  "Neptune",
  "The windiest planet. Its winds can blow at over 2,000 km an hour!",
  "8th planet from the Sun"
 ],
 "pluto": [
  "pluto",
  "Pluto",
  "A dwarf planet with a giant heart-shaped plain of ice.",
  "Far beyond Neptune"
 ],
 "comet": [
  "comet",
  "A comet",
  "An icy ball from the edge of the solar system. Its tail always points away from the Sun.",
  "Orbits the Sun"
 ],
 "meteor": [
  "meteor",
  "A shooting star",
  "A tiny space rock that burns up as it zooms into Earth's air.",
  "Earth's sky"
 ],
 "hubble": [
  "hubble",
  "Hubble Space Telescope",
  "A telescope that orbits the Earth and takes amazing photos of deep space.",
  "Orbits the Earth"
 ],
 "polaris": [
  "polaris",
  "The Pole Star",
  "Polaris stays almost still in the night sky, so sailors used it to find north.",
  "Above the North Pole"
 ],
 "orion": [
  "orion",
  "Orion",
  "A constellation you can spot by the three bright stars of Orion's Belt.",
  "The night sky"
 ],
 "nebula": [
  "nebula",
  "A nebula",
  "A giant cloud of gas and dust where new stars are born.",
  "Deep space"
 ],
 "milkyway": [
  "milkyway",
  "The Milky Way",
  "Our home galaxy. It has more than 100 billion stars!",
  "Our galaxy"
 ],
 "andromeda": [
  "andromeda",
  "Andromeda",
  "The nearest big galaxy to ours. It is slowly moving towards the Milky Way.",
  "2.5 million light years away"
 ],
 "blackhole": [
  "blackhole",
  "A black hole",
  "Its gravity is so strong that not even light can escape!",
  "Deep space"
 ],
 "earth": [
  "earth",
  "Home: the Earth",
  "Welcome home! Earth is the only planet we know with life. Water covers about 71% of it.",
  "3rd planet from the Sun"
 ]
};
// real star patterns: name, place, size and colour
export const SKY={
 orion:{stars:[['bet',300,120,7,'#ff8c42','Betelgeuse'],['bel',470,130,5,'#e7f5ff','Bellatrix'],['aln',360,250,4.5,'#d0ebff','Alnitak'],['alm',392,240,4.5,'#d0ebff','Alnilam'],['min',424,230,4.5,'#d0ebff','Mintaka'],['sai',320,380,5,'#d0ebff','Saiph'],['rig',480,370,7,'#a5d8ff','Rigel'],['mei',390,70,3,'#fff','Meissa']],lines:[['bet','aln'],['bel','min'],['aln','alm'],['alm','min'],['aln','sai'],['min','rig'],['bet','mei'],['bel','mei'],['bet','bel']],
  tasks:[{t:'Tap the 3 stars in a row: Orion\'s belt.',ids:['aln','alm','min'],f:'Orion\'s belt is 3 bright stars in a line.'},{t:'Tap Betelgeuse, the red star at Orion\'s shoulder.',ids:['bet'],f:'Betelgeuse looks red because it is cooler than the Sun. It is a red supergiant.'},{t:'Tap Rigel, the bright blue-white star at his knee.',ids:['rig'],f:'Rigel is blue-white because it is much hotter than the Sun.'}]},
 polaris:{stars:[['dub',250,190,6,'#ffe8cc','Dubhe'],['mer',245,270,5,'#fff','Merak'],['phe',350,290,5,'#fff','Phecda'],['meg',355,215,4,'#fff','Megrez'],['ali',440,200,5,'#fff','Alioth'],['miz',510,185,5,'#fff','Mizar'],['alk',580,210,5,'#fff','Alkaid'],['pol',265,40,6,'#fff9db','Polaris']],lines:[['dub','mer'],['mer','phe'],['phe','meg'],['meg','dub'],['meg','ali'],['ali','miz'],['miz','alk']],
  tasks:[{t:'Find the Plough (Big Dipper). Tap the 2 pointer stars at the end of its bowl.',ids:['dub','mer'],f:'Dubhe and Merak are called the pointer stars.'},{t:'Follow the pointers\' line up, about 5 times their gap. Tap Polaris!',ids:['pol'],f:'Polaris sits almost exactly above the North Pole, so it always shows the way north. From Sri Lanka it is low, just above the northern horizon.'}]}};
