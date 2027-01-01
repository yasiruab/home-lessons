// The stage of Today's mission: camera, light, the hero (Bolt or Sprinkles), little sparks, and helpers that wait and move.
import * as THREE from 'three';
import {makeSky, makeClouds, makeLights, setDay} from 'isle/world.js';
import {makeBolt} from 'isle/bolt.js';
import {makeSprinkles} from 'bakery/cast.js';
import {FIT0} from 'bakery/cloth.js';
import {smooth} from 'isle/smooth.js';
const PI = Math.PI, TAU = PI * 2; export const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = k => k * k * (3 - 2 * k), ang = d => Math.atan2(Math.sin(d), Math.cos(d));
export const TEST = location.search.includes('test');
export function makeStage(canvas, kid, fit) {
  const R = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST}); R.setPixelRatio(Math.min(devicePixelRatio, 1.5)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.1;
  const scene = new THREE.Scene(), girl = kid === 'r'; scene.fog = new THREE.Fog(0xbfe9ff, 45, 150); const cam = new THREE.PerspectiveCamera(40, 1, .1, 900), sky = makeSky(), clouds = makeClouds(), lights = makeLights(scene); scene.add(sky.sky, clouds.group);
  setDay(1, {sky, lights, scene, clouds, sea: {sea: {material: {color: new THREE.Color()}}, pond: {material: {color: new THREE.Color()}}}}); const sd = new THREE.Vector3(.55, .78, .42).normalize(); sky.u.sun.value.copy(sd); {const c = lights.sun.shadow.camera; c.left = c.bottom = -17; c.right = c.top = 17; c.updateProjectionMatrix()}
  if (girl) {sky.u.top.value.set(0x7fb4ff); sky.u.hor.value.set(0xffdcec); sky.u.bot.value.set(0xffd3e6); scene.fog.color.set(0xffdcec); clouds.mat.color.set(0xfff4fa); lights.hemi.color.set(0xffeef6); lights.hemi.groundColor.set(0x9fd68c); lights.hemi.intensity = 1.0; lights.sun.intensity = 2.5}
  const S = {T: 0, R, scene, cam, sky, lights, clouds, ons: [], gy: () => 0};
  // --- waiting in the time of the stage; a new part stops everything that was still running ---
  let L = []; S.cut = () => {L = []}; S.tween = (s, f = () => {}) => new Promise(ok => L.push({t0: S.T, s, f, ok})); S.wait = s => S.tween(s);
  // --- the hero ---
  const H = S.H = {x: 0, y: 0, z: 0, a: 0, v: 0, ph: 0, up: 0, wave: 0, cheer: 0, dizzy: 0}, body = girl ? makeSprinkles({...FIT0, ...(fit || {})}) : makeBolt(); body.scale.setScalar(girl ? .92 : .5); body.traverse(o => {if (o.isMesh) o.castShadow = true}); scene.add(body); S.body = body; H.h = girl ? 2.0 : 1.75;
  S.put = (x, z, a, y) => {Object.assign(H, {x, z, up: 0, v: 0, y: y ?? S.gy(x, z)}); if (a !== undefined) H.a = a};
  S.turn = (a, s = .35) => {const a0 = H.a, d = ang(a - a0); return S.tween(s, k => {H.a = a0 + d * ease(k); H.v = Math.sin(k * PI) * .8})};
  S.walk = async (x, z, o = {}) => {const x0 = H.x, z0 = H.z, d = Math.hypot(x - x0, z - z0); if (d < .02) return; await S.turn(Math.atan2(x - x0, z - z0), .22); await S.tween(d / (o.sp || 2.6), k => {const e = k < .1 ? k * k * 5 : k > .9 ? 1 - (1 - k) * (1 - k) * 5 : (k - .05) / .9; H.x = x0 + (x - x0) * e; H.z = z0 + (z - z0) * e; H.y = o.y !== undefined ? o.y : S.gy(H.x, H.z); H.v = Math.sin(Math.min(1, Math.min(k, 1 - k) * 8) * PI / 2) * (o.sp || 2.6)}); H.v = 0; if (o.a !== undefined) await S.turn(o.a, .3)};
  S.hop = async (x, y, z, o = {}) => {const x0 = H.x, y0 = H.y, z0 = H.z; await S.turn(Math.atan2(x - x0, z - z0) + (o.back ? PI : 0), .18); await S.tween(o.s || .62, k => {H.x = x0 + (x - x0) * k; H.z = z0 + (z - z0) * k; H.y = y0 + (y - y0) * k; H.up = Math.sin(k * PI) * (o.h || 1.35)}); H.up = 0};
  // --- sparks ---
  const NP = 420, pp = new Float32Array(NP * 3).fill(-99), pc = new Float32Array(NP * 3), pg = new THREE.BufferGeometry(), P = Array.from({length: NP}, () => ({l: 0})), dot = (() => {const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 13, 0, TAU); g.fill(); return new THREE.CanvasTexture(c)})(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('color', new THREE.BufferAttribute(pc, 3)); const pts = new THREE.Points(pg, new THREE.PointsMaterial({size: .17, map: dot, alphaTest: .4, vertexColors: true, toneMapped: false})); pts.frustumCulled = false; scene.add(pts); let pn = 0; const tc = new THREE.Color();
  S.puff = (x, y, z, n = 14, cols = [0xffffff], o = {}) => {for (let i = 0; i < n; i++) {const k = pn++ % NP, q = P[k], a = Math.random() * TAU, s = (o.v || 2.2) * (.4 + Math.random() * .8); Object.assign(q, {x, y, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: (o.up || 2.4) * (.5 + Math.random() * .8), l: (o.l || .8) * (.7 + Math.random() * .6), g: o.g ?? 8}); tc.set(cols[i % cols.length]); pc.set([tc.r, tc.g, tc.b], k * 3)} pg.attributes.color.needsUpdate = true};
  S.party = (x, y, z) => S.puff(x, y, z, 80, [0xffd43b, 0xff6b6b, 0x4dabf7, 0x51cf66, 0xf783ac, 0xffffff], {v: 4.4, up: 5.5, l: 1.8, g: 6});
  // --- the camera looks at a point from an angle; the card covers the right side or the bottom, so the picture moves out of its way ---
  const C = S.C = {x: 0, y: 1, z: 0, yaw: 0, pit: .3, w: 9, h: 6}, K = {...C, d: 14, side: 0, dock: 0}; S.side = S.dock = 0; let vw = 1, vh = 1; const want = () => {const t = Math.tan(cam.fov * PI / 360) * 2; return Math.max(C.h / (t * Math.max(.35, (vh - S.dock) / vh)), C.w / (t * Math.max(.3, (vw - S.side) / vw) * vw / vh))};
  S.view = (o, now) => {Object.assign(C, o); if (now) {for (const k of ['x', 'y', 'z', 'yaw', 'pit']) K[k] = C[k]; K.d = want(); K.side = S.side; K.dock = S.dock}};
  const size = () => {vw = innerWidth; vh = innerHeight; R.setSize(vw, vh, false); cam.aspect = vw / vh; cam.updateProjectionMatrix()}; size(); addEventListener('resize', size);
  let ox = 0, oy = 0, tx = 0, ty = 0, dr = null; canvas.addEventListener('pointerdown', e => {dr = [e.clientX, e.clientY]}); addEventListener('pointermove', e => {if (dr) {tx = cl((dr[0] - e.clientX) * .002, -.4, .4); ty = cl((e.clientY - dr[1]) * .0016, -.1, .22)}}); addEventListener('pointerup', e => {if (dr && Math.hypot(e.clientX - dr[0], e.clientY - dr[1]) < 8 && S.tap) S.tap(e); dr = null; tx = ty = 0});
  S.ray = e => {const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(e.clientX / vw * 2 - 1, 1 - e.clientY / vh * 2), cam); return r};
  const v3 = new THREE.Vector3(); S.screen = (x, y, z) => {v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * vw, (1 - v3.y) / 2 * vh]};
  function step(dt) {S.T += dt; const T = S.T, now = L; L = []; const keep = []; for (const q of now) {const k = cl((T - q.t0) / Math.max(.001, q.s)); q.f(k); if (k >= 1) q.ok(); else keep.push(q)} L = keep.concat(L);
    const k = 1 - Math.exp(-dt * 3.2); for (const n of ['x', 'y', 'z', 'yaw', 'pit']) K[n] += (C[n] - K[n]) * k; K.d += (want() - K.d) * k; K.side += (S.side - K.side) * k; K.dock += (S.dock - K.dock) * k; ox += (tx - ox) * Math.min(1, dt * 7); oy += (ty - oy) * Math.min(1, dt * 7);
    const yaw = K.yaw + ox, pit = K.pit + oy; cam.position.set(K.x + Math.sin(yaw) * Math.cos(pit) * K.d, K.y + Math.sin(pit) * K.d, K.z + Math.cos(yaw) * Math.cos(pit) * K.d); cam.lookAt(K.x, K.y, K.z); cam.setViewOffset(vw, vh, K.side / 2, K.dock / 2, vw, vh); cam.updateMatrixWorld();
    lights.sun.position.set(sd.x * 60, sd.y * 60, -3 + sd.z * 60); lights.sun.target.position.set(0, 0, -3); sky.sky.position.copy(cam.position); clouds.group.position.set(-40, 0, -70); clouds.move(dt);
    H.ph += H.v * dt * 5.2; H.wave = Math.max(0, H.wave - dt); H.cheer = Math.max(0, H.cheer - dt); H.dizzy = Math.max(0, H.dizzy - dt); const ch = H.cheer > 0 ? 1 : 0; body.position.set(H.x, H.y + H.up + (ch && !girl ? Math.abs(Math.sin(T * 9)) * .22 : 0), H.z); body.rotation.set(0, H.a, H.dizzy > 0 ? Math.sin(T * 12) * .12 * Math.min(1, H.dizzy) : 0);
    if (girl) {body.pose(T, {walk: cl(H.v / 2), cheer: ch}); if (H.wave > .05 && !ch) body.arms[1].rotation.set(0, 0, 2.3 + Math.sin(T * 9) * .35)} else body.pose(T, {walk: cl(H.v / 1.5), ph: H.ph, wave: H.wave > 0 ? 1 : 0, cheer: ch});
    let any = false; for (let i = 0; i < NP; i++) {const q = P[i]; if (q.l <= 0) {if (pp[i * 3 + 1] > -90) {pp[i * 3 + 1] = -99; any = true} continue} any = true; q.l -= dt; q.vy -= q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; pp[i * 3] = q.x; pp[i * 3 + 1] = q.y; pp[i * 3 + 2] = q.z} if (any) pg.attributes.position.needsUpdate = true;
    for (const f of S.ons) f(dt, T)}
  const G = S.G = smooth(R, {name: 'mission', size, test: TEST}).scene(scene, cam);
  S.step = step; S.render = () => R.render(scene, cam); S.ready = () => G.ready(S.render, step); S.go = () => G.loop({step, draw: S.render, hold: () => S.frozen});
  return S;
}
