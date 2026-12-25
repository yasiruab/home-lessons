// A bright playroom, buttons and a camera shared by Bolt's newer labs.
import {THREE, R, canvas, $, el, clamp, lerp, env, mat, mesh, sfx, bubble, free, picker, host} from './common.js';
import {makeBolt} from './bolt.js';
const {PI, exp, min, max, abs, tan, sin} = Math;
export const flat = c => new THREE.MeshBasicMaterial({color: c, toneMapped: false});
export function room(wall, floor, dots, rug, guide = null, gy = 0) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1.6, .1, 120); scene.background = new THREE.Color(wall); scene.environment = env(); scene.environmentIntensity = .55; scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c4a8, .85));
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.1); sun.position.set(5, 12, 9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, {left: -8, right: 8, top: 9, bottom: -3, near: 1, far: 34}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun);
  mesh(scene, new THREE.PlaneGeometry(70, 40), flat(wall), 0, 12, -7); const fl = mesh(scene, new THREE.PlaneGeometry(70, 30), mat(floor, {roughness: .8}), 0, -.12, 4); fl.rotation.x = -PI / 2; mesh(scene, new THREE.BoxGeometry(70, .5, .2), mat(0xffffff), 0, .1, -6.9);
  if (rug) [[3.7, rug[0], .06], [2.9, 0xffffff, .09], [2.2, rug[1], .12]].forEach(([r, c, h]) => mesh(scene, new THREE.CylinderGeometry(r, r, h, 72), mat(c, {roughness: .9}), 0, -.12 + h / 2, 0));
  dots.forEach(([x, y, r, c]) => {mesh(scene, new THREE.CylinderGeometry(r, r, .12, 48), flat(c), x, y, -6.9).rotation.x = PI / 2});
  const bolt = guide || makeBolt(); scene.add(bolt); let aspect = 1.6; const V = {x: 0, y: 2, h: 5, tilt: .1}, to = {...V};
  return {scene, cam, bolt, pick: picker(cam), V, get half() {return V.h * aspect / 2}, get aspect() {return aspect},
    look(y, h, x = 0, tilt = .1, snap) {Object.assign(to, {x, y, h, tilt}); if (snap) Object.assign(V, to)},
    place() {const t = tan(cam.fov * PI / 360), d = max(V.h / 2 / t, 3.6 / 2 / t / aspect); cam.position.set(V.x, V.y + sin(V.tilt) * d, Math.cos(V.tilt) * d); cam.lookAt(V.x, V.y, 0); cam.updateMatrixWorld()},
    step(dt, t, cheer, bx) {const k = 1 - exp(-dt * 3); for (const q in V) V[q] = lerp(V[q], to[q], k); this.place(); const half = V.h * aspect / 2; if (guide) {bolt.baseY = gy; bolt.pose(t, cheer)} else bolt.pose(t, {cheer, wave: t % 9 < 1.6 ? 1 : 0, look: -.45}); bolt.position.x = lerp(bolt.position.x, V.x + (bx ?? half - V.h * .17), 1 - exp(-dt * 7)); if (!guide) bolt.position.y = 0; bolt.position.z = -.7; bolt.rotation.y = -.35; bolt.scale.setScalar(guide ? clamp(V.h * .15, .3, .95) : clamp(V.h * .125, .3, .95)); bolt.visible = aspect > 1.1},
    size(a) {aspect = a; cam.aspect = a; cam.updateProjectionMatrix(); this.place()}};
}
export const B = (t, f, {on, cls = '', off} = {}) => {const b = el('button', {type: 'button', innerHTML: t, className: cls, disabled: !!off}); if (on != null) b.setAttribute('aria-pressed', on); b.onclick = () => {sfx.click(); f()}; return b};
export const T = t => el('b', {className: 'cnt', innerHTML: t}), gap = () => el('i', {className: 'gap'});
export const rows = (...r) => $('#ctl').replaceChildren(...r.map(k => el('div', {className: 'row'}, ...k)));
// inside the lesson, only things he has already learned are asked
export const knows = s => {try {return host && host.knows ? !!host.knows(s) : true} catch (e) {return true}};
// drag to turn, tap to choose
export function hands(o) {let d = null; const dn = e => {canvas.setPointerCapture(e.pointerId); d = {x: e.clientX, y: e.clientY, m: false}; o.down?.(e, d)}, mv = e => {if (!d) return; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9) d.m = true; o.move?.(e, d)}, up = e => {if (!d) return; const q = d; d = null; o.up?.(e, q); if (!q.m && !q.used) o.tap?.(e)}, no = () => {const q = d; d = null; q && o.up?.(null, q)};
  canvas.addEventListener('pointerdown', dn); canvas.addEventListener('pointermove', mv); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', no); return () => {canvas.removeEventListener('pointerdown', dn); canvas.removeEventListener('pointermove', mv); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', no)}}
// what to show when a step is not learned yet
export function locked(steps) {let n = null; try {n = host && host.next && host.next(steps)} catch (e) {} return [T('🔒 Learn this first, then come back and play!'), ...(n ? [B(`Go to ${n.n} ▶`, () => host.go(n.v), {cls: 'hot'})] : [])]}
