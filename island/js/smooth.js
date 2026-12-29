// Keeps the 3D pages moving evenly on a small computer such as the children's Chromebook. Every 3D page uses it:
//   const G = smooth(renderer, {name: 'safari', size});   G.scene(scene, camera);   await G.ready(draw, step);   G.loop({step, draw, hold});
// 1. soft shadows with 4 looks at the shadow picture for each dot, done by the graphics chip, in place of 16
// 2. rough things (grass, wood, cloth, sand) skip the shine that nobody can see on them
// 3. shadows of things that stand still are drawn once and kept; only what moves is drawn again
// 4. plants and animals outside the picture are not sent to the graphics chip
// 5. the page measures the computer while it opens, picks a sharpness that keeps up, and watches it afterwards
import * as THREE from 'three';
const C = THREE.ShaderChunk, F32 = Float32Array, now = () => performance.now(), LS = 'dev-smooth';
const NO = 'dev-smooth-off', noNo = () => {try {return Date.now() - localStorage.getItem(NO) < 12096e5} catch (e) {return false}};
export const OFF = (() => {try {return new URLSearchParams(location.search).get('smooth') === '0' || noNo()} catch (e) {return false}})();

/* ---------- 1 and 2: the recipes for one dot ---------- */
let HW = false;
if (!OFF && !C.smoothDone) {
  const k = 'shadowmap_pars_fragment', a = 'uniform sampler2D directionalShadowMap', b = 'vec2 cubeToUV(';
  if (C[k].includes(a) && C[k].includes(b)) {HW = true; C[k] = C[k].replace(a, 'uniform highp sampler2DShadow directionalShadowMap').replace(b, () => `
  #if NUM_DIR_LIGHT_SHADOWS > 0
  float getShadow( highp sampler2DShadow map, vec2 size, float strong, float bias, float radius, vec4 p ) {
    p.xyz /= p.w; p.z += bias; float s = 1.0;
    if ( p.x >= 0.0 && p.x <= 1.0 && p.y >= 0.0 && p.y <= 1.0 && p.z <= 1.0 ) {
      vec2 q = p.xy * size, c = floor( q + 0.5 ), f = q + 0.5 - c, w0 = 3.0 - 2.0 * f, w1 = 1.0 + 2.0 * f, o0 = ( 2.0 - f ) / w0 - 1.0, o1 = f / w1 + 1.0; c -= 0.5;
      s = ( w0.x * w0.y * texture( map, vec3( ( c + o0 ) / size, p.z ) ) + w1.x * w0.y * texture( map, vec3( ( c + vec2( o1.x, o0.y ) ) / size, p.z ) )
        + w0.x * w1.y * texture( map, vec3( ( c + vec2( o0.x, o1.y ) ) / size, p.z ) ) + w1.x * w1.y * texture( map, vec3( ( c + o1 ) / size, p.z ) ) ) / 16.0; }
    return mix( 1.0, s, strong ); }
  #endif
  ` + b)}
  // a very rough thing that is not metal: its shine is so wide and weak that leaving it out changes nothing to look at
  const p = 'lights_physical_pars_fragment', d1 = /reflectedLight\.directSpecular\s*\+=\s*irradiance\s*\*\s*BRDF_GGX\([^;]*;/, d2 = /void RE_IndirectSpecular_Physical\([^{]*\{/, m = 'lights_fragment_maps', d3 = /radiance\s*\+=\s*getIBLRadiance\([^;]*;/;
  if (d1.test(C[p]) && d2.test(C[p]) && d3.test(C[m])) {
    C[p] = '\n#if defined( USE_METALNESSMAP ) || defined( USE_CLEARCOAT ) || defined( USE_SHEEN ) || defined( USE_IRIDESCENCE )\n#define SHINY true\n#else\n#define SHINY ( material.roughness < 0.8 || metalness > 0.05 )\n#endif\n' + C[p].replace(d1, x => `if ( SHINY ) { ${x} } else reflectedLight.directDiffuse += irradiance * 0.004;`).replace(d2, x => x + `\n if ( ! SHINY ) { reflectedLight.indirectDiffuse += ( material.diffuseColor * 0.96 + 0.03 ) * irradiance * ${(1 / Math.PI).toFixed(6)}; return; }\n`);
    C[m] = C[m].replace(d3, x => `if ( SHINY ) { ${x} }`)}
  C.smoothDone = '1'}
/* ---------- places are worked out again only for things that moved, and not for hidden ones ---------- */
let LEAN = false; if (!OFF && !THREE.Object3D.prototype.smoothed) {const P = THREE.Object3D.prototype, was = P.updateMatrix; P.smoothed = true;
  P.updateMatrix = function () {const p = this.position, q = this.quaternion, s = this.scale, e = this.matrix.elements, k = this._sm;
    if (k !== undefined) {if (k.p === this.parent && k.x === p.x && k.y === p.y && k.z === p.z && k.a === q._x && k.b === q._y && k.c === q._z && k.d === q._w && k.i === s.x && k.j === s.y && k.k === s.z && k.e === e[12] && k.f === e[0]) return; was.call(this); k.p = this.parent; k.x = p.x; k.y = p.y; k.z = p.z; k.a = q._x; k.b = q._y; k.c = q._z; k.d = q._w; k.i = s.x; k.j = s.y; k.k = s.z; k.e = e[12]; k.f = e[0]; return}
    was.call(this); this._sm = {p: this.parent, x: p.x, y: p.y, z: p.z, a: q._x, b: q._y, c: q._z, d: q._w, i: s.x, j: s.y, k: s.z, e: e[12], f: e[0]}};
  P.updateMatrixWorld = function (force) {if (LEAN && this.visible === false && !this.isLight && !this.isCamera) {if (force) this.matrixWorldNeedsUpdate = true; return}
    if (this.matrixAutoUpdate) this.updateMatrix(); if (this.matrixWorldNeedsUpdate || force) {if (this.matrixWorldAutoUpdate === true) {if (this.parent === null) this.matrixWorld.copy(this.matrix); else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)} this.matrixWorldNeedsUpdate = false; force = true}
    const c = this.children; for (let i = 0, l = c.length; i < l; i++) c[i].updateMatrixWorld(force)}}

/* ---------- corners that are written down many times are written once ---------- */
// The same picture with a third of the work: a corner that three or six triangles share is worked out once, not six times.
export function weld(g) {if (g.index || g.isInstancedBufferGeometry || g.userData.sm || Object.keys(g.morphAttributes).length || !g.attributes.position) return false; g.userData.sm = 1; const n = g.attributes.position.count, A = Object.entries(g.attributes); if (n < 240) return false;
  for (const [, a] of A) if (a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || a.count !== n || a.usage !== THREE.StaticDrawUsage || a.version > 1) return false;
  const V = A.map(([, a]) => {const r = a.array; return {s: a.itemSize, u: r.BYTES_PER_ELEMENT === 4 ? new Uint32Array(r.buffer, r.byteOffset, r.length) : r}}), size = 1 << Math.ceil(Math.log2(n * 1.6)), mask = size - 1, table = new Int32Array(size).fill(-1), id = new Uint32Array(n), first = new Uint32Array(n); let k = 0;
  for (let i = 0; i < n; i++) {let h = 2166136261; for (const {s, u} of V) for (let j = i * s, e = j + s; j < e; j++) h = Math.imul(h ^ u[j], 16777619) ^ h >>> 13; h &= mask; for (;;) {const t = table[h]; if (t < 0) {table[h] = k; first[k] = i; id[i] = k++; break} const o = first[t]; let same = true; for (const {s, u} of V) {for (let j = 0; j < s; j++) if (u[o * s + j] !== u[i * s + j]) {same = false; break} if (!same) break} if (same) {id[i] = t; break} h = h + 1 & mask}}
  if (k > n * .8) return false; g.dispose(); for (const [name, a] of A) {const s = a.itemSize, f = a.array, t = new f.constructor(k * s); for (let i = 0; i < k; i++) for (let j = 0; j < s; j++) t[i * s + j] = f[first[i] * s + j]; g.setAttribute(name, new THREE.BufferAttribute(t, s, a.normalized))} g.setIndex(new THREE.BufferAttribute(k < 65536 ? new Uint16Array(id) : id, 1)); return true}

/* ---------- 3: shadows ---------- */
const NOKIDS = [], STUB = {visible: true, layers: {test: () => false}, children: NOKIDS}, TMP = new THREE.Matrix4(), BALL = new THREE.Sphere(), FR = new THREE.Frustum();
const tri = m => {const g = m.geometry; return (g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0) / 3 * (m.isInstancedMesh ? m.count : 1)};
const ballOf = g => {if (!g.boundingSphere) g.computeBoundingSphere(); return g.boundingSphere};
// a stand-in for a thing: the same shape and place, but without the things that hang on it
const alone = (m, more) => Object.create(m, {children: {value: NOKIDS}, ...more});
// the first k places of a list of copies: only those are drawn
const copies = n => {const a = new THREE.InstancedBufferAttribute(new F32(n * 16), 16); a.setUsage(THREE.DynamicDrawUsage); return a}, sendK = (a, k) => {a.clearUpdateRanges(); if (k) {a.addUpdateRange(0, k * a.itemSize); a.needsUpdate = true}};
function shadowKeeper(R, Q) {
  const SM = R.shadowMap, orig = SM.render, clear = R.clear, gl = R.getContext(), ST = new Map(); let mode = 0, src = null, dst = null, W = 0, H = 0;
  const blit = (from, to) => {const was = gl.getParameter(gl.FRAMEBUFFER_BINDING), sc = gl.isEnabled(gl.SCISSOR_TEST); if (sc) gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, from); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, was); if (sc) gl.enable(gl.SCISSOR_TEST)};
  // the library empties the shadow picture before it draws; here it can start from the kept picture
  R.clear = function (...a) {if (mode) blit(src, dst); else clear.apply(R, a)};
  const keep = (w, h) => {const was = gl.getParameter(gl.FRAMEBUFFER_BINDING), fb = gl.createFramebuffer(), rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.bindRenderbuffer(gl.RENDERBUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, was); return {fb, rb, ok, at: null}};
  const drop = Z => {for (const k of [Z.A, Z.B]) if (k) {gl.deleteFramebuffer(k.fb); gl.deleteRenderbuffer(k.rb)} if (Z.rt) {Z.rt.depthTexture.dispose(); Z.rt.dispose()} for (const r of Z.stat) r.st = false; Object.assign(Z, {A: null, B: null, rt: null, stat: [], job: null, ok: false, dirty: true})};
  const make = (Z, sh) => {const w = sh.mapSize.x, h = sh.mapSize.y, d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); d.minFilter = d.magFilter = THREE.LinearFilter; d.compareFunction = THREE.LessEqualCompare;
    Z.rt = new THREE.WebGLRenderTarget(w, h, {minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: d}); Z.w = w; Z.h = h; Z.view = {texture: d, dispose() {}, mine: true}; sh.camera.updateProjectionMatrix(); R.initRenderTarget(Z.rt); Z.fb = R.properties.get(Z.rt).__webglFramebuffer};
  const same = (w, e) => {for (let i = 0; i < 16; i++) {const d = w[i] - e[i]; if (d > 1e-4 || d < -1e-4) return false} return true};
  // look at everything that throws a shadow: what stands still, what moves, what has gone
  function collect(Z, scene) {const n = ++Z.n, dyn = Z.dyn; dyn.length = 0; let more = 0;
    const walk = o => {if (!o.visible) return; const m = o.material;
      if (o.castShadow && o.isMesh && m && m.visible !== false) {const g = o.geometry, gv = g.attributes.position ? g.attributes.position.version : 0, I = o.isInstancedMesh, iv = I ? o.instanceMatrix.version : 0, ct = I ? o.count : 0; let r = Z.recs.get(o);
        if (!r) {Z.recs.set(o, r = {m: o, w: new F32(16), s: 0, st: false, at: 0, g, gv, iv, ct, px: alone(o), mv: !!(o.isSkinnedMesh || o.morphTargetInfluences)}); r.w.set(o.matrixWorld.elements)}
        else if (r.mv) {} else if (r.g !== g || r.gv !== gv || r.iv !== iv || r.ct !== ct || !same(r.w, o.matrixWorld.elements)) {r.w.set(o.matrixWorld.elements); r.g = g; r.gv = gv; r.iv = iv; r.ct = ct; r.s = 0; r.pj = null; if (r.st) {r.st = false; Z.dirty = true}} else r.s++;
        r.at = n; if (!r.st) {dyn.push(r); if (r.s > 40) more += tri(o)}}
      const k = o.children; for (let i = 0; i < k.length; i++) walk(k[i])}; walk(scene);
    for (const r of Z.stat) if (r.st && r.at !== n) {r.st = false; Z.dirty = true}
    if (more > 600 && n - Z.last > 45) Z.dirty = true;
    if (n % 400 === 0) for (const [o, r] of Z.recs) if (n - r.at > 300) Z.recs.delete(o)}
  const put = (L, a) => {const e = L.matrixWorld.elements, t = L.target.matrixWorld.elements; e[12] = a[0]; e[13] = a[1]; e[14] = a[2]; t[12] = a[3]; t[13] = a[4]; t[14] = a[5]};
  const draw = (L, list, cam, from) => {STUB.children = list; mode = from ? 1 : 0; src = from; try {orig.call(SM, [L], STUB, cam)} finally {mode = 0; STUB.children = NOKIDS}};
  // which things reach the light's picture from place a
  const lookFrom = (c, a) => {c.position.set(a[0], a[1], a[2]); c.lookAt(a[3], a[4], a[5]); c.updateMatrixWorld(); FR.setFromProjectionMatrix(TMP.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse))};
  const inside = m => {if (m.frustumCulled) return true; if (m.isInstancedMesh) return true; BALL.copy(ballOf(m.geometry)).applyMatrix4(m.matrixWorld); BALL.radius = BALL.radius * 1.4 + .3; return FR.intersectsSphere(BALL)};
  const still = r => {const m = r.m; if (!m.isInstancedMesh || m.count < 6) return inside(m) ? r.px : null; const n = m.count, from = m.instanceMatrix.array, b = ballOf(m.geometry); if (!r.pj) r.pj = alone(m, {instanceMatrix: {value: copies(n)}, count: {value: 0, writable: true}, frustumCulled: {value: false}});
    const to = r.pj.instanceMatrix.array; let k = 0; for (let i = 0; i < n; i++) {TMP.fromArray(from, i * 16); BALL.copy(b).applyMatrix4(TMP).applyMatrix4(m.matrixWorld); if (FR.intersectsSphere(BALL)) {for (let j = 0; j < 16; j++) to[k * 16 + j] = from[i * 16 + j]; k++}} r.pj.count = k; sendK(r.pj.instanceMatrix, k); return k ? r.pj : null};
  function one(L, scene, cam) {const sh = L.shadow, c = sh.camera; if (!L.isDirectionalLight || !HW) {orig.call(SM, [L], scene, cam); return}
    let Z = ST.get(L); if (!Z) ST.set(L, Z = {recs: new Map(), stat: [], dyn: [], n: 0, last: -99, turn: -99, dirty: true, job: null, A: null, B: null, rt: null, skip: 0, ok: false});
    if (Z.rt && (sh.map !== Z.view || Z.w !== sh.mapSize.x || Z.h !== sh.mapSize.y)) drop(Z); if (sh.map && !sh.map.mine) sh.map.dispose(); if (!Z.rt) make(Z, sh); W = Z.w; H = Z.h; dst = Z.fb;
    if (Q.every > 1 && Z.ok && !Q.now && ++Z.skip % Q.every) {sh.map = Z.view; return}                               // an even beat: moving shadows in every second picture
    sh.map = Z.rt; collect(Z, scene);
    const e = L.matrixWorld.elements, t = L.target.matrixWorld.elements, me = [e[12], e[13], e[14], t[12], t[13], t[14]], slack = (c.right - c.left) * .065;
    const turned = a => {let d = 0, l = 0; for (let i = 0; i < 3; i++) {const u = me[i] - me[i + 3]; d += Math.abs(u - a[i] + a[i + 3]); l += Math.abs(u)} return d > 2e-3 * l}, off = a => Math.hypot(me[3] - a[3], me[4] - a[4], me[5] - a[5]);
    if (Z.was && turned(Z.was)) Z.turn = Z.n; Z.was = me; if (Z.A && Z.A.at) {const d = off(Z.A.at); if (turned(Z.A.at) || d > slack * 2.8) {Z.A.at = null; Z.job = null; Z.dirty = true; for (const r of Z.stat) r.st = false; Z.stat = []; Z.dyn.length = 0; for (const r of Z.recs.values()) if (r.at === Z.n) Z.dyn.push(r)} else if (d > slack && !Z.job) Z.dirty = true}
    if (Z.dirty && !Z.job && !Z.no && (Q.now || Z.n > 20 && Z.n - Z.turn > 12)) {if (!Z.A) {Z.A = keep(W, H); Z.B = keep(W, H); Z.no = !Z.A.ok || !Z.B.ok}
      const list = []; for (const r of Z.recs.values()) if (r.at === Z.n && !r.mv && r.s > (Q.now ? 0 : 10)) list.push(r);
      if (list.length && !Z.no) {const at = me.slice(); if (Z.A.at) for (const i of [0, 2]) {const d = Math.max(-slack * .6, Math.min(slack * .6, (me[3 + i] - Z.A.at[3 + i]) * .6)); at[i] += d; at[3 + i] += d} Z.job = {list, i: 0, at}; Z.last = Z.n} Z.dirty = false}
    // a new kept picture is drawn a piece at a time, so that no single moment is slow
    if (Z.job) {const J = Z.job, first = J.i === 0, part = []; let sum = 0; put(L, J.at); lookFrom(c, J.at); while (J.i < J.list.length && (sum < Q.piece || Q.now)) {const r = J.list[J.i++]; if (r.s < 2 && !Q.now) {J.bad = true; r.no = J; continue} const p = still(r); if (p) {part.push(p); sum += tri(p)}}
      draw(L, part, cam, first ? null : Z.B.fb); blit(dst, Z.B.fb);
      if (J.i >= J.list.length) {[Z.A, Z.B] = [Z.B, Z.A]; Z.A.at = J.at; for (const r of Z.stat) r.st = false; Z.stat = J.list.filter(r => r.no !== J); for (const r of Z.stat) {if (r.s < 2 && !Q.now) Z.dirty = true; r.st = true} if (J.bad) Z.dirty = true; Z.job = null; Z.dyn.length = 0; for (const r of Z.recs.values()) if (r.at === Z.n && !r.st) Z.dyn.push(r)}}
    const a = Z.A && Z.A.at; if (a) {put(L, a); lookFrom(c, a)} else lookFrom(c, me); const list = []; for (const r of Z.dyn) if (inside(r.m)) list.push(r.px); draw(L, list, cam, a ? Z.A.fb : null); put(L, me); Z.ok = true; sh.map = Z.view}
  SM.render = function (lights, scene, cam) {if (!SM.enabled || !lights.length) return; for (const L of lights) one(L, scene, cam)};
  return {ST, forget() {for (const [L, Z] of ST) {if (Z.rt) {drop(Z); L.shadow.map = null}} ST.clear()}, info: () => [...ST.values()].map(Z => ({n: Z.n, kept: Z.stat.length, moving: Z.dyn.length, all: Z.recs.size, at: !!(Z.A && Z.A.at), job: !!Z.job, no: Z.no}))}}

/* ---------- 4: only what can be seen is sent ---------- */
function viewKeeper(R, Q) {
  const recs = new Map(), skins = new Map(), P = new THREE.Vector3(), pv = new THREE.Matrix4(), old = new F32(16), hid = [], cut = []; let n = 0, stamp = 0, S = null, cam = null, look = null;
  // copies that have stood still for a while get a second, shorter list with only the ones in the picture
  const scan = () => {const walk = o => {if (o.isInstancedMesh) {const g = o.geometry; let r = recs.get(o); if (!r) recs.set(o, r = {m: o, v: -1, c: 0, ok: false}); const v = o.instanceMatrix.version; if (r.v !== v || r.c !== o.count || r.g !== g) {Object.assign(r, {v, c: o.count, g, ok: false, seen: 0})} else if (!r.ok && ++r.seen > 1 && r.c > 5 && r.c * (g.index ? g.index.count : g.attributes.position.count) > 1800 && !o.userData.all) ready(r)} else if (o.isSkinnedMesh && !o.frustumCulled) skins.set(o, n); const k = o.children; for (let i = 0; i < k.length; i++) walk(k[i])}; walk(S); for (const [o, k] of skins) if (k !== n) skins.delete(o); if (recs.size > 400) recs.clear()};
  const ready = r => {const m = r.m, c = r.c, b = ballOf(r.g), from = m.instanceMatrix.array; m.updateWorldMatrix(true, false); r.w = m.matrixWorld.clone(); r.b = new F32(c * 4); for (let i = 0; i < c; i++) {TMP.fromArray(from, i * 16); BALL.copy(b).applyMatrix4(TMP).applyMatrix4(m.matrixWorld); r.b.set([BALL.center.x, BALL.center.y, BALL.center.z, BALL.radius * 1.06], i * 4)}
    if (m.boundingSphere === null) m.computeBoundingSphere(); r.im = copies(c); r.set = new Uint16Array(c); r.k = 0; r.ex = []; if (m.instanceColor) r.col = new THREE.InstancedBufferAttribute(new F32(c * 3), 3); for (const a in r.g.attributes) {const q = r.g.attributes[a]; if (q.isInstancedBufferAttribute) {const z = new THREE.InstancedBufferAttribute(new q.array.constructor(q.array.length), q.itemSize, q.normalized); r.ex.push([a, q, z])}} r.ok = true; r.stamp = -1};
  const fill = r => {const b = r.b, c = r.c, p = FR.planes, far = Q.far(S), x0 = P.x, y0 = P.y, z0 = P.z, tiny = Q.tiny, thin = Q.thin; let k = 0, ch = false; const set = r.set;
    for (let i = 0; i < c; i++) {const x = b[i * 4], y = b[i * 4 + 1], z = b[i * 4 + 2], q = b[i * 4 + 3], d2 = (x - x0) ** 2 + (y - y0) ** 2 + (z - z0) ** 2; if (d2 > (far + q) ** 2 || q * q < tiny * tiny * d2 || thin && q < .9 && d2 > thin * thin && i * .618034 % 1 > thin * thin / d2 + .25) continue; const pad = q + .4 + Math.sqrt(d2) * .05; let ok = true; for (let j = 0; j < 4; j++) {const N = p[j].normal; if (N.x * x + N.y * y + N.z * z + p[j].constant < -pad) {ok = false; break}} if (!ok) continue; if (set[k] !== i || k >= r.k) {set[k] = i; ch = true} k++}
    if (!ch && k === r.k) return; r.k = k; const one = (from, to, s) => {const f = from.array, t = to.array; for (let i = 0; i < k; i++) {const u = set[i] * s, w = i * s; for (let j = 0; j < s; j++) t[w + j] = f[u + j]} sendK(to, k)}; one(r.m.instanceMatrix, r.im, 16); if (r.col) one(r.m.instanceColor, r.col, 3); for (const [, q, z] of r.ex) one(q, z, q.itemSize)};
  return {recs, skins, before(scene, camera) {S = scene; cam = camera; n++; if (n % (n < 60 ? 5 : 25) === 1) scan(); if (!recs.size && !skins.size) return; if (cam.matrixWorldAutoUpdate !== false && cam.parent === null) cam.updateMatrixWorld(); pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); FR.setFromProjectionMatrix(pv); P.setFromMatrixPosition(cam.matrixWorld);
      const e = pv.elements; let d = look ? 0 : 9; if (look) for (let i = 0; i < 12; i++) d = Math.max(d, Math.abs(e[i] - old[i])); if (d > .03 || !look || look.distanceToSquared(P) > .16) {old.set(e); (look ||= new THREE.Vector3()).copy(P); stamp++}
      for (const r of recs.values()) {const m = r.m; if (!r.ok || !m.visible) continue; if (m.instanceMatrix.version !== r.v || m.count !== r.c || m.geometry !== r.g || r.col && !m.instanceColor || !r.w.equals(m.matrixWorld)) {r.ok = false; r.v = -1; continue} if (r.stamp !== stamp) {fill(r); r.stamp = stamp}
        r.o = [m.instanceMatrix, m.instanceColor, m.count]; if (r.k) {m.instanceMatrix = r.im; if (r.col) m.instanceColor = r.col; for (const [a, , z] of r.ex) r.g.attributes[a] = z; m.count = r.k} else m.visible = false; cut.push(r)}
      for (const m of skins.keys()) {if (!m.visible) continue; BALL.copy(ballOf(m.geometry)).applyMatrix4(m.matrixWorld); BALL.radius = BALL.radius * 1.5 + .4; if (!FR.intersectsSphere(BALL)) {m.visible = false; hid.push(m)}}},
    // the shadow picture needs the whole list for a moment
    whole(f) {for (const r of cut) {const m = r.m; m.visible = true; [m.instanceMatrix, m.instanceColor, m.count] = r.o; for (const [a, q] of r.ex) r.g.attributes[a] = q} for (const m of hid) m.visible = true; try {f()} finally {for (const r of cut) {const m = r.m; if (r.k) {m.instanceMatrix = r.im; if (r.col) m.instanceColor = r.col; for (const [a, , z] of r.ex) r.g.attributes[a] = z; m.count = r.k} else m.visible = false} for (const m of hid) m.visible = false}},
    after() {for (const r of cut) {const m = r.m; m.visible = true; [m.instanceMatrix, m.instanceColor, m.count] = r.o; for (const [a, q] of r.ex) r.g.attributes[a] = q} for (const m of hid) m.visible = true; cut.length = hid.length = 0}}}

/* ---------- 5: the right sharpness for this computer, and an even beat ---------- */
const store = {get(k) {try {return (JSON.parse(localStorage.getItem(LS)) || {})[k]} catch (e) {return null}}, set(k, v) {try {const o = JSON.parse(localStorage.getItem(LS)) || {}; o[k] = v; localStorage.setItem(LS, JSON.stringify(o))} catch (e) {}}};
export function smooth(R, o = {}) {
  const dpr = Math.min(devicePixelRatio || 1, o.max || 1.5), LOW = Math.max(.74, Math.min(1, (devicePixelRatio || 1) * .7)), Q = {every: 1, piece: 45000, now: false, tiny: .0016, thin: 0, far: s => s.fog && s.fog.far ? s.fog.far * 1.02 : 1e9}, key = o.name || 'page', gl = R.getContext(), px = new Uint8Array(4), size = o.size || (() => {});
  const G = {R, Q, pr: dpr, hi: dpr, half: false, log: [], off: OFF}; let S = null, cam = null, sk = null, vk = null;
  if (!OFF && !o.test) R.debug.checkShaderErrors = false;     // asking for messages makes the page stop and wait
  if (!OFF) {sk = shadowKeeper(R, Q); vk = viewKeeper(R, Q); G.sk = sk; G.vk = vk; const render = R.render, sr = R.shadowMap.render;
    R.shadowMap.render = function (l, s, c) {if (s === S && vk.on) vk.whole(() => sr(l, s, c)); else sr(l, s, c)};
    R.render = function (s, c) {R.info.render.frame++; /* a new number for every picture: without it a shape that has just changed is not sent again, and vanishes */ if (s !== S || R.getRenderTarget() !== null || o.all) return render.call(R, s, c); const auto = s.matrixWorldAutoUpdate; if (auto) {LEAN = true; try {s.updateMatrixWorld()} finally {LEAN = false}} s.matrixWorldAutoUpdate = false; vk.before(s, c); vk.on = true; try {render.call(R, s, c)} finally {vk.on = false; vk.after(); s.matrixWorldAutoUpdate = auto}}}
  const light = on => {Q.every = on ? 2 : 1; Q.thin = on ? 26 : 0; Q.tiny = on ? .003 : .0016}; G.light = light;
  const setPR = v => {v = Math.max(LOW, Math.min(dpr, v)); if (Math.abs(v - G.pr) < .02) return false; G.pr = v; R.setPixelRatio(v); size(); return true}; G.setPR = setPR;
  // the scene that fills the window
  G.scene = (s, c) => {if (S && S !== s && !OFF) {sk.forget(); vk.recs.clear(); vk.skins.clear()} S = s; cam = c; return G};
  G.weld = s => {if (OFF || !s) return; const seen = new Set(); s.traverse(m => {const g = m.geometry; if (m.isMesh && g && !seen.has(g) && !m.userData.loose) {seen.add(g); weld(g)}})};
  const done = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  // while the page is still behind its "loading" picture: get every recipe ready, then time a few pictures, big and small
  G.ready = async (draw, step) => {if (OFF) return G; G.weld(S); if (o.test) return G; try {
      if (S) {await Promise.race([R.compileAsync(S, cam), new Promise(r => setTimeout(r, 15000))]); const seen = new Set(); S.traverse(m => {for (const k of [].concat(m.material || [])) for (const a of ['map', 'normalMap', 'emissiveMap', 'alphaMap', 'bumpMap', 'roughnessMap']) {const t = k[a]; if (t && !seen.has(t)) {seen.add(t); if (t.image && (t.image.complete ?? true) && !t.isRenderTargetTexture && t.version > 0) R.initTexture(t)}}})}
      for (let i = 0; i < 4; i++) {if (step) step(.016); draw()} for (let i = 0; i < 9; i++) draw(); Q.now = true; draw(); Q.now = false; draw(); done();
      // a graphics chip that cannot follow one of the new recipes: the page opens again without this helper (for two weeks on this computer)
      const wrong = R.info.programs.some(q => !gl.getProgramParameter(q.program, gl.LINK_STATUS)); let err = 0; for (let i = 0; i < 9; i++) {const e = gl.getError(); if (!e) break; if (e === gl.INVALID_OPERATION || e === gl.INVALID_FRAMEBUFFER_OPERATION) err = e} if ((wrong || err) && !gl.isContextLost()) {let kept = false; try {localStorage.setItem(NO, Date.now()); kept = noNo()} catch (x) {} try {window.parent.__speed(key + '@off', {wrong, err})} catch (x) {} if (kept) {location.reload(); await new Promise(() => {})}}
      const cost = v => {setPR(v); draw(); done(); let b = 1e9; for (let i = 0; i < 4; i++) {const t = now(); draw(); done(); b = Math.min(b, now() - t)} return b}; let js = 0; if (step) {const L = []; for (let i = 0; i < 5; i++) {const t = now(); step(.016); L.push(now() - t)} js = L.sort((a, b) => a - b)[2]}
      const big = cost(dpr), sm = cost(LOW), b = Math.max(1e-3, (big - sm) / (dpr * dpr - LOW * LOW)), a = Math.max(0, sm - b * LOW * LOW) + js, was = store.get(key), fit = ms => Math.sqrt(Math.max(0, (ms - a) / b)); let v = fit(11.5), half = false;
      if (v < LOW + .04) {half = true; v = fit(26)} if (was && Date.now() - was.t < 12096e5) {if (was.half && !half && v < dpr) {half = true} v = Math.min(v, was.pr * 1.12)}
      G.half = half; light(half || v < dpr * .98 || big > 7); setPR(v); draw(); G.log.push(`big ${big.toFixed(1)} small ${sm.toFixed(1)} js ${js.toFixed(1)} -> ${G.pr.toFixed(2)}${half ? ' half' : ''}`)} catch (e) {console.warn('smooth', e)} return G};
  // the loop: every picture is shown for the same time. hold() = true: nothing to draw now
  G.loop = ({step, draw, hold}) => {let last = now(), n = 0, bad = 0, dtS = 1 / 60, good = 0, tries = 0, before = 0, pr0 = 0; const seen = [], save = () => store.set(key, {pr: +G.pr.toFixed(2), half: G.half, t: Date.now()});
    const watch = raw => {if (raw > 240) return; seen.push(raw); if (++n < 45) return; const s = seen.sort((a, b) => a - b), avg = s.slice(0, 42).reduce((a, b) => a + b, 0) / 42; n = seen.length = 0; G.avg = avg;     // three odd pictures in 45 do not count
      if (G.half) {if (avg > 37 && G.pr > LOW + .01) {setPR(G.pr * .86); save()} return}
      if (avg > 19.8) {good = 0; if (++bad < 2) return; bad = 0; if (before && avg > before * .94 && tries > 1 || G.pr <= LOW + .01) {if (avg > 21) {G.half = true; light(true); setPR(pr0 || G.pr)}} else {before = avg; tries++; pr0 ||= G.pr; light(true); setPR(G.pr * (avg > 30 ? .8 : .88))} save(); G.log.push(`${avg.toFixed(1)} ms -> ${G.pr.toFixed(2)}${G.half ? ' half' : ''}`)}
      else {bad = 0; if (++good === 8) save()}};
    // a small note for grown-ups: how evenly this page ran on this kind of computer (index.html keeps it with the progress, as hl-speed)
    let shown = 0, worst = 0, told = 0; const tell = raw => {shown += raw; if (raw > 90) worst++; if (shown > [2e4, 15e4][told]) {told++; try {const u = navigator.userAgent, d = /CrOS/.test(u) ? 'chromebook' : /Mac/.test(u) ? 'mac' : /Android/.test(u) ? 'android' : /Win/.test(u) ? 'windows' : 'other', x = gl.getExtension('WEBGL_debug_renderer_info'); window.parent.__speed(`${key}@${d}`, {ms: +(G.avg || 0).toFixed(1), jerks: worst, secs: Math.round(shown / 1000), pr: +G.pr.toFixed(2), of: +dpr.toFixed(2), half: G.half ? 1 : 0, first: G.log[0] || '', gpu: x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)).slice(0, 90) : '', win: innerWidth + 'x' + innerHeight})} catch (e) {}}};
    const f = t => {requestAnimationFrame(f); if (document.hidden || hold && hold()) {last = t; n = seen.length = 0; return} const raw = t - last; if (G.half && raw < 25) return; last = t; if (raw <= 0) return; watch(raw); if (told < 2) tell(Math.min(raw, 1000));
      const dt = Math.min(.05, Math.max(.001, raw / 1000)); dtS = Math.abs(dt - dtS) > .012 ? dt : dtS + (dt - dtS) * .25; if (o.test) dtS = dt; step(dtS); draw(raw)}; requestAnimationFrame(f)};
  // the page closes: give the graphics chip back at once
  addEventListener('pagehide', e => {if (e.persisted) return; try {R.domElement.addEventListener('webglcontextlost', x => x.stopImmediatePropagation(), true); R.setAnimationLoop(null); R.forceContextLoss()} catch (x) {}});
  window.__smooth = G; return G}

