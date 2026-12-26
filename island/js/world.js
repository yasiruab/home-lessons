// Sky, sea, foam, pond water, clouds, lights, and day and night.
import * as THREE from 'three';
import {groundY, shorePoint, shorePointB, shoreA, shoreB, shoreD, POND, LAKE, LAG, VOLC, VAL, SEA, NOISE} from './terrain.js';
import {rng} from './scenery.js';

const lerpC = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);

export function makeSky() {
  const u = {top: {value: new THREE.Color(0x3a97ee)}, hor: {value: new THREE.Color(0xbfe9ff)}, bot: {value: new THREE.Color(0x9fdcf0)}, sun: {value: new THREE.Vector3(.4, .7, -.6)}, glow: {value: 1}};
  const m = new THREE.ShaderMaterial({uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vd; void main(){vd=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform vec3 top,hor,bot,sun;uniform float glow;varying vec3 vd;void main(){float y=vd.y;vec3 c=y>0.?mix(hor,top,pow(clamp(y,0.,1.),.55)):mix(hor,bot,clamp(-y*4.,0.,1.));
      float s=max(dot(vd,normalize(sun)),0.);c+=glow*(vec3(1.,.93,.7)*pow(s,400.)*2.+vec3(1.,.85,.6)*pow(s,12.)*.25);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`});
  const sky = new THREE.Mesh(new THREE.SphereGeometry(450, 32, 16), m); sky.renderOrder = -1;
  // stars and a moon for the night
  const sp = [], R = rng(3); for (let i = 0; i < 700; i++) {const a = R() * 6.28, y = .08 + R() * .92, r = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * r * 420, y * 420, Math.sin(a) * r * 420)}
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({color: 0xffffff, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false}));
  const moon = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 16), new THREE.MeshBasicMaterial({color: 0xfff9db, fog: false, transparent: true, opacity: 0}));
  return {sky, u, stars, moon};
}

export function makeSea(valley = true) {
  const g = new THREE.PlaneGeometry(1100, 1100, 160, 160); g.rotateX(-Math.PI / 2); g.translate(43, 0, 3);
  const T = {value: 0}, m = new THREE.MeshStandardMaterial({color: 0x1fb2cc, transparent: true, opacity: .78, roughness: .12, metalness: .08, depthWrite: false});
  m.onBeforeCompile = sh => {sh.uniforms.uT = T;
    sh.vertexShader = 'uniform float uT;varying vec2 vP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y+=sin(position.x*.18+uT*1.1)*.07+sin(position.z*.23+uT*.8)*.06;vP=position.xz;');
    sh.fragmentShader = 'uniform float uT;varying vec2 vP;\n' + NOISE + sh.fragmentShader
     .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 c=(vP-vec2(43.,3.))/vec2(106.,78.);float e=min((length(c)-1.)*84.,(length((vP-vec2(62.,134.))/vec2(62.,53.))-1.)*56.);vec2 tw=max(abs(vP-vec2(-156.,29.))-vec2(72.,41.),0.);e=min(e,length(tw)-1.);float d=length(vViewPosition);float nr=1.-smoothstep(30.,130.,d);
      float a=n2(vP*.9+vec2(uT*.35,uT*.2)),b=n2(vP*1.1-vec2(uT*.25,-uT*.3));float cau=smoothstep(.12,0.,abs(a-b));
      diffuseColor.rgb+=vec3(.35,.5,.5)*cau*.32*nr;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.45,.7,.85),smoothstep(6.,45.,e));diffuseColor.a=mix(.34,1.,smoothstep(4.,42.,e));`)
     .replace('#include <normal_fragment_maps>', `{float k=.9;vec2 q=vP;float w=clamp(1.2-length(vViewPosition)*.008,.15,1.);float x1=n2(q*1.7+uT*.6)-n2(q*1.7+vec2(.25,0.)+uT*.6),z1=n2(q*1.7-uT*.5)-n2(q*1.7+vec2(0.,.25)-uT*.5);normal=normalize(normal+(viewMatrix*vec4(x1,0.,z1,0.)).xyz*k*w);}`)};
  const sea = new THREE.Mesh(g, m); sea.position.y = SEA; sea.renderOrder = 2;
  // foam along the shore
  const N = 700, pos = [], col = [], idx = [], edge = (pt, own) => {const o = pos.length / 3; for (let i = 0; i <= N; i++) {const th = i / N * Math.PI * 2; for (const [d, al] of [[2.2, 0], [.9, .9], [-1.6, 0]]) {const p = pt(th, d); pos.push(p.x, Math.max(SEA + .1, groundY(p.x, p.z) + .05), p.z); col.push(1, 1, 1, al * Math.max(0, 1 - Math.max(0, shoreD(p.x, p.z) - own(p.x, p.z) - .1) * 1.2))}}
    for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) {const a = o + i * 3 + j, b = a + 3; idx.push(a, b, a + 1, a + 1, b, b + 1)}}; edge(shorePoint, shoreA); if (valley) edge(shorePointB, shoreB);
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute('color', new THREE.Float32BufferAttribute(col, 4)); fg.setIndex(idx);
  const foam = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide})); foam.renderOrder = 3;
  // the pond and the lake
  const still = new THREE.MeshStandardMaterial({color: 0x4fa3b8, transparent: true, opacity: .62, roughness: .08, metalness: .1, depthWrite: false}); still.onBeforeCompile = sh => {sh.uniforms.uT = T; sh.vertexShader = 'varying vec2 vP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xz;'); sh.fragmentShader = 'uniform float uT;varying vec2 vP;\n' + NOISE + sh.fragmentShader.replace('#include <normal_fragment_maps>', `{float x1=n2(vP*2.+uT*.4)-n2(vP*2.+vec2(.25,0.)+uT*.4),z1=n2(vP*2.-uT*.3)-n2(vP*2.+vec2(0.,.25)-uT*.3);normal=normalize(normal+(viewMatrix*vec4(x1,0.,z1,0.)).xyz*.4);}`)};
  const pond = new THREE.Mesh(new THREE.PlaneGeometry(POND.x1 - POND.x0, POND.z1 - POND.z0).rotateX(-Math.PI / 2), still); pond.position.set((POND.x0 + POND.x1) / 2, POND.y, (POND.z0 + POND.z1) / 2);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), still); lake.scale.set(LAKE.rx * 1.28, 1, LAKE.rz * 1.28); lake.position.set(LAKE.x, LAKE.y, LAKE.z); pond.renderOrder = lake.renderOrder = 2;
  const lag = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), still); lag.scale.set(LAG.rx * 1.34, 1, LAG.rz * 1.34); lag.position.set(LAG.x, LAG.y, LAG.z); lag.renderOrder = 2; lag.visible = valley; const w = new THREE.Group(); w.add(sea, foam, lake, lag); return {group: w, sea, foam, pond, T};   // the pond belongs to Block Town
}

export function makeClouds() {
  const g = new THREE.Group(), R = rng(11), mat = new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: .25});
  const sph = new THREE.SphereGeometry(1, 14, 10), all = [], list = [];
  for (let i = 0; i < 12; i++) {const n = 4 + Math.floor(R() * 4), c = {x: -110 + R() * 310, y: 40 + R() * 18, z: -140 + R() * 340, v: .6 + R() * .8, p: []};
    for (let k = 0; k < n; k++) {const r = 3 + R() * 3; c.p.push([(k - n / 2) * 3.2 + R(), R() * 1.2, (R() - .5) * 2.5, r]); all.push(c)} list.push(c)}
  const im = new THREE.InstancedMesh(sph, mat, all.length), M = new THREE.Matrix4(); im.frustumCulled = false; g.add(im);
  const move = dt => {let i = 0; for (const c of list) {c.x += c.v * dt; if (c.x > 210) c.x = -120; for (const [x, y, z, r] of c.p) {M.makeScale(r, r * .75, r).setPosition(c.x + x, c.y + y, c.z + z); im.setMatrixAt(i++, M)}} im.instanceMatrix.needsUpdate = true};
  move(0); return {group: g, move, mat};
}

export function makeLights(scene) {
  const hemi = new THREE.HemisphereLight(0xcdeeff, 0x6ab04c, 1.25);
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera; c.left = -30; c.right = 30; c.top = 30; c.bottom = -30; c.near = 1; c.far = 200; sun.shadow.bias = -.0004; sun.shadow.normalBias = .055;
  scene.add(hemi, sun, sun.target);
  return {hemi, sun};
}

// day = 1 is a sunny day, 0 is night. Everything that changes with it is set here.
export function setDay(day, w) {
  const {sky, lights, scene, clouds, sea} = w, n = 1 - day;
  sky.u.top.value.copy(lerpC(0x0b1640, 0x3a97ee, day)); sky.u.hor.value.copy(lerpC(0x2b3a78, 0xbfe9ff, day)); sky.u.bot.value.copy(lerpC(0x1b2550, 0x9fdcf0, day));
  sky.u.glow.value = day; sky.stars.material.opacity = Math.max(0, n * 1.2 - .2); sky.moon.material.opacity = Math.min(1, n * 1.5);
  scene.fog.color.copy(sky.u.hor.value);
  lights.hemi.intensity = 1.05 + .2 * day; lights.hemi.color.copy(lerpC(0x8fa8ff, 0xcdeeff, day));
  lights.sun.intensity = 1.0 + 1.4 * day; lights.sun.color.copy(lerpC(0x9fb4ff, 0xfff4e0, day));
  clouds.mat.color.copy(lerpC(0x5c6a9c, 0xffffff, day)); clouds.mat.emissiveIntensity = .05 + .2 * day;
  sea.sea.material.color.copy(lerpC(0x1a4a7a, 0x1fb2cc, day)); sea.pond.material.color.copy(lerpC(0x2a5c8a, 0x4fa3b8, day));
}

// the volcano: soft smoke that climbs and drifts, and a glow in the crater at night
export function makeVolcano() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,.85)'); r.addColorStop(.45, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const tex = new THREE.CanvasTexture(cv);
  const y0 = groundY(VOLC.x + 5, VOLC.z) - 1.2, G = new THREE.Group(), N = 13, puff = Array.from({length: N}, (_, i) => {const s = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, transparent: true, opacity: 0, depthWrite: false, color: 0xd9d4cf})); s.userData.p = i / N; G.add(s); return s});
  const lava = new THREE.Mesh(new THREE.CircleGeometry(3.1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: 0xff7a2a})); lava.position.set(VOLC.x, groundY(VOLC.x + 2.6, VOLC.z), VOLC.z); G.add(lava);
  return {group: G, update(dt, T, day, cam) {G.visible = Math.hypot(cam.x - VOLC.x, cam.z - VOLC.z) < 290; if (!G.visible) return; lava.material.color.setHex(0xff7a2a).multiplyScalar(.85 + .15 * Math.sin(T * 1.7) * Math.sin(T * .9));
    for (const s of puff) {const u = s.userData; u.p += dt * .035; if (u.p > 1) u.p -= 1; const p = u.p, h = p * 30; s.position.set(VOLC.x + p * p * 17 + Math.sin(p * 9 + T * .1) * 1.4, y0 + h, VOLC.z - p * 5 + Math.cos(p * 7) * 1.2); s.scale.setScalar(4 + p * 15); s.material.opacity = Math.min(1, p * 7) * (1 - p) * .62; const w = .35 + .65 * day, f = Math.max(0, 1 - p * 5) * (1.2 - day); s.material.color.setRGB(w * .86 + f, w * .83 + f * .4, w * .82 + f * .1)}}}}
