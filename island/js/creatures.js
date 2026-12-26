// Loads the sculpted animals and draws them: skeleton, fur, stripes, spots, scales, and a soft fur edge up close.
import * as THREE from 'three';
const bin = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer;
const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 cell(vec3 x){vec3 i=floor(x),f=fract(x);float a=9.,b=9.;for(int u=-1;u<2;u++)for(int v=-1;v<2;v++)for(int w=-1;w<2;w++){vec3 g=vec3(u,v,w);vec3 o=.15+.7*vec3(h3(i+g),h3(i+g+31.7),h3(i+g+77.3));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
vec2 cell8(vec3 x){x-=.5;vec3 i=floor(x),f=fract(x);float a=9.,b=9.;for(int u=0;u<2;u++)for(int v=0;v<2;v++)for(int w=0;w<2;w++){vec3 g=vec3(u,v,w);vec3 o=vec3(h3(i+g),h3(i+g+31.7),h3(i+g+77.3))*.6-.3;float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
float line(float v,float w){float e=fwidth(v)+.02;return 1.-smoothstep(w-e,w+e,abs(v));}`;
const PATTERN = `
vec3 q=vRest;float pm=0.;float ax=abs(q.x);
#if PAT==1 /* zebra */
 {float up=smoothstep(.62,.8,q.y/uH);float body=q.z*11.+sin(q.y*5.+q.z*2.)*.7+(vn(q*4.)-.5)*1.6-max(0.,-q.z-.35)*q.y*7.;float leg=q.y*20.+q.z*3.+(vn(q*6.)-.5)*2.;float neck=(q.z*.75+q.y*.72)*13.+(vn(q*5.)-.5)*1.4;float s=up<.5?leg:(q.z>.42&&q.y+q.z*.35>1.4?neck:body);float w=sin(s*1.9);float e=fwidth(s)*1.9+.12;pm=smoothstep(-e,e,w-.05);}
#elif PAT==2 /* giraffe */
 {float k=q.y>uH*1.25?5.2:4.6;vec2 c=cell(q*k+vn(q*6.)*.25);float d=c.y-c.x;float e=fwidth(d)+.02;pm=smoothstep(.13-e,.13+e,d)*smoothstep(uH*.32,uH*.5,q.y);pm*=.82+.3*vn(q*9.);}
#elif PAT==3 /* leopard rosettes */
 {float k=q.y<uH*.72?14.:9.5;vec2 c=cell(q*k);float r=c.x;float gap=step(.16,vn(q*k*1.7));float e=fwidth(r)+.03;float ringd=abs(r-.3);pm=(1.-smoothstep(.09-e,.09+e,ringd))*gap;if(k>10.)pm=1.-smoothstep(.3-e,.3+e,r);float inn=1.-smoothstep(.2,.3,r);col.rgb*=mix(1.,.8,inn*step(k,10.)*vCol.a);}
#elif PAT==4 /* tiger */
 {float up=smoothstep(.35,.7,q.y/uH);float n=vn(vec3(ax*5.,q.y*4.,q.z*5.));float s=q.z*21.+sin(q.y*7.+q.z*3.)*1.1+n*3.4+ax*3.;if(q.y<uH*.55)s=q.y*30.+n*3.;float w=sin(s*1.6)-.42-.45*vn(vec3(ax*3.,q.y*9.,q.z*2.));float e=fwidth(s)*1.6+.06;pm=smoothstep(-e,e,w)*(.35+.65*max(up,.5));}
#elif PAT==5 /* big patches */
 {float n=vn(q*2.6+7.)+.22*vn(q*9.);float e=fwidth(n)+.012;pm=smoothstep(.62-e,.62+e,n)*smoothstep(uH*.45,uH*.6,q.y);}
#elif PAT==6 /* small spots */
 {vec2 c=cell(q*uPS);float e=fwidth(c.x)+.03;pm=1.-smoothstep(.27-e,.27+e,c.x);}
#elif PAT==7 /* wrinkled skin or scales */
 {vec2 c=cell(q*uPS*vec3(1.,1.,.75));float d=c.y-c.x;pm=(1.-smoothstep(.0,.22,d))*.36+.25*vn(q*3.);hgt+=smoothstep(0.,.3,d)*.07;}
#elif PAT==8 /* scalloped feathers */
 {vec2 c=cell(q*uPS*vec3(1.,1.25,.7));float d=c.y-c.x;pm=(1.-smoothstep(.02,.42,d))*.38+.4*vn(q*7.);hgt+=smoothstep(0.,.4,d)*.04;}
#elif PAT==10 /* turtle shell plates */
 {vec2 c=cell(vec3(q.x*uPS,0.,q.z*uPS));float d=c.y-c.x;pm=1.-smoothstep(.05,.14,d);col.rgb*=.75+.5*vn(vec3(q.x*30.,0.,q.z*30.+c.x*9.));hgt+=smoothstep(0.,.25,d)*.25;}
#elif PAT==11 /* elephant skin: fine folds, rings round the trunk, pink freckles */
 {vec3 w=q+.09*vec3(vn(q*4.),vn(q*4.+9.),vn(q*4.+17.));float far=clamp(1.5-length(vViewPosition)*.07,0.,1.);float a=abs(2.*vn(w*vec3(9.,17.,9.))-1.),b=abs(2.*vn(w*vec3(19.,11.,17.)+31.)-1.),c=abs(2.*vn(w*vec3(38.,44.,38.)+5.)-1.);float f1=1.-smoothstep(0.,.3,a),f2=1.-smoothstep(0.,.26,b),f3=1.-smoothstep(0.,.5,c);float tr=smoothstep(1.82,1.95,q.z)*step(ax,.24)*step(q.y,2.12);float rg=.5+.5*sin(q.y*62.+vn(q*8.)*2.6);rg=smoothstep(.62,1.,rg)*tr;float fo=(f1*.45+f2*.35+f3*.2)*far;
  pm=fo*.3*(1.-tr*.8)+rg*.32+.26*vn(q*1.9)*(1.-tr);hgt-=((f1*.22+f2*.2+f3*.12)*(1.-tr)*.4+rg*.2)*vCol.a*far;col.rgb*=.9+.2*vn(q*3.1+4.);col.rgb*=mix(1.,.93+.14*vn(q*21.),far);float fr=smoothstep(.64,.8,vn(q*30.))*(tr*smoothstep(1.5,.8,q.y)*.45+(1.-vCol.a)*.22*step(1.4,q.y));col.rgb=mix(col.rgb,vec3(.6,.36,.31),fr);}
#elif PAT==12 /* dinosaur hide: small pebbly scales, some big ones, folds, soft bands and blotches */
 {float wps=uPS*uSc,D=length(vViewPosition),far=clamp(1.7-D*wps*.0075,0.,1.);float up=smoothstep(.3,.95,q.y/uH);vec3 w=q+.35*vec3(vn(q*.8),vn(q*.8+9.),vn(q*.8+17.));
  float n1=vn(w*1.25),n2=vn(q*4.3+3.);float b=sin(q.z*uPV.x*3.1416+(n1-.5)*4.+q.y*1.1);float bands=smoothstep(-.15,.75,b+(n2-.5)*.9)*uPV.y;float blot=smoothstep(.5,.74,n1*.68+n2*.36)*uPV.z;pm=clamp(bands+blot,0.,1.)*.62*(.35+.65*up);
  col.rgb*=.86+.28*vn(q*2.3+5.);
  float sk=1.-step(.01,gloss);far*=sk;float mid=clamp(1.6-D*wps*.0019,0.,1.)*sk;if(mid>0.){float brk=smoothstep(.38,.72,vn(q*uPS*.07+11.));vec2 e=cell8(q*uPS*.3+4.);float big=smoothstep(.26,.14,e.x)*smoothstep(.3,.9,vCol.a);float f1=brk*(1.-smoothstep(0.,.3,abs(2.*vn(w*vec3(3.,9.,5.)*(uPS*.045))-1.))),f2=(1.-.6*brk)*(1.-smoothstep(0.,.45,abs(2.*vn(w*vec3(13.,17.,15.)*(uPS*.045)+7.)-1.)));
   col.rgb*=1.-(f1*.17+f2*.1)*mid;col.rgb*=1.+big*.14*mid;hgt+=(big*.9-f1*.7-f2*.28)*mid*(17./wps)*vCol.a;}
  if(far>0.){vec2 c=cell8(q*uPS*vec3(1.,1.,.8));float d=c.y-c.x;col.rgb*=1.-(1.-smoothstep(0.,.22,d))*.26*far;col.rgb*=.93+.14*smoothstep(.1,.5,c.x)*far;hgt+=smoothstep(0.,.4,d)*.34*far*(17./wps);}}
#elif PAT==13 /* cartoon: crisp painted markings, soft velvet skin. TP adds a fine coat pattern where the paint value is about .65; 1 is a solid marking */
 {float w=fwidth(vCol.a)*.9+.04;
  #if TP==0
  float mk=smoothstep(.5-w,.5+w,vCol.a);
  #elif TP==6 /* octopus: spots that spread until the whole skin has a new colour */
  float th=mix(1.1,.07,uPV.x);float mk=smoothstep(th-w-.03,th+w+.03,vCol.a);
  #elif TP==7 /* clownfish: white bands with a thin black edge */
  float mk=smoothstep(.5-w,.5+w,vCol.a);col.rgb=mix(col.rgb,vec3(.03,.022,.02),smoothstep(.37-w,.37+w,vCol.a)*step(gloss,.01));
  #elif TP==8 /* whales: soft spots, and long grooves under the chin */
  float mk=smoothstep(.5-w,.5+w,vCol.a)*.75;{float an=atan(ax,uPV.x+.15-q.y)/.150,g=abs(fract(an)-.5),e=fwidth(an);float gr=smoothstep(.13+e,.05,g)*smoothstep(uPV.x,uPV.x-.07,q.y)*smoothstep(uPV.y-.1,uPV.y+.15,q.z)*smoothstep(uPV.z+.06,uPV.z-.10,q.z)*smoothstep(.56,.48,ax)*clamp(1.5-e*2.6,0.,1.)*step(gloss,.01);col.rgb*=1.-.34*gr;hgt-=gr*.05;}
  #else
  float so=smoothstep(.86-w,.86+w,vCol.a),rg=smoothstep(.38,.5,vCol.a),mk=0.;
   #if TP==1 /* leopard: broken rings on the body, spots on the legs and head */
   float big=smoothstep(.62,.74,q.y+.25*smoothstep(.45,.2,abs(q.z+.1)))*step(q.z,.42);vec2 c=cell(q*vec3(10.6,10.6,9.2)+.35*vn(q*13.));float e=fwidth(c.x)+.03;float ring=(1.-smoothstep(.125-e,.125+e,abs(c.x-.315)))*smoothstep(.30,.40,vn(q*21.));vec2 c2=cell(q*14.5);float e2=fwidth(c2.x)+.03;float sp=1.-smoothstep(.31-e2,.31+e2,c2.x);mk=mix(sp,ring,step(.5,big));col.rgb*=mix(1.,.86,(1.-smoothstep(.16,.24,c.x))*step(.5,big)*rg);
   #elif TP==2 /* giraffe: patches with pale lines between them */
   vec2 c=cell(q*uPS+.35*vn(q*7.));float d=c.y-c.x,e=fwidth(d)+.02;mk=smoothstep(.115-e,.115+e,d);
   #elif TP==3 /* zebra: bands round the body, neck, legs and face */
   float n=(vn(q*5.)-.5)*.6;float sb=(q.z-max(0.,-q.z-.22)*(q.y-uPV.x)*1.5)/.128;float sn=(q.y*.90+q.z*.42)/.108-6.6;float sh=(q.z*.95-q.y*.42)/.088+7.03;float sl=q.y/.092-(q.z>0.?4.4:9.8);float s=mix(sb,mix(sn,sh,smoothstep(uPV.z-.10,uPV.z+.08,q.y)),smoothstep(uPV.y-.13,uPV.y+.11,q.z+.12*(q.y-.95)));s=mix(sl,s,smoothstep(uPV.x-.10,uPV.x+.13,q.y))+n;float f=abs(fract(s)-.5)*2.;float e=fwidth(s)*1.6+.05;mk=smoothstep(.52-e,.52+e,f);
   #elif TP==4 /* tiger: tapering stripes */
   float n=vn(vec3(ax*4.,q.y*3.6,q.z*4.2));float s=q.y<.36?q.y/.088+n*.8:q.z/.135+sin(q.y*6.5)*.30+n*1.05;float f=abs(fract(s)-.5)*2.;float th=.66+.16*vn(vec3(ax*5.,q.y*7.,floor(s)*3.1));if(q.y>=.36)th+=.34*smoothstep(.62,.40,q.y);float e=fwidth(s)*1.6+.05;mk=smoothstep(th-e,th+e,f);
   #elif TP==5 /* spotted deer: small pale spots */
   vec2 c=cell(q*vec3(8.6,8.6,7.6));float e=fwidth(c.x)+.03;mk=1.-smoothstep(.27-e,.27+e,c.x);
   #elif TP==9 /* cheetah: round black spots all over */
   vec2 c=cell(q*vec3(11.5,11.5,10.));float e=fwidth(c.x)+.03;mk=1.-smoothstep(.30-e,.30+e,c.x);
   #endif
  mk=max(mk*rg,so);
  #endif
  col.rgb=mix(col.rgb,uPC*(.55+.45*clamp(dot(vCol.rgb,vec3(.33))*1.3,0.,1.)),mk*step(gloss,.01));float n0=vn(vRest*vec3(120.,70.,95.)),n1=vn(vRest*vec3(48.,30.,40.)+7.);float nf=clamp(1.5-length(vViewPosition)*.16,0.,1.)*step(gloss,.01);hgt+=(n0*.6+n1*.4)*.035*nf;col.rgb*=1.+(n0-.5)*.09*nf+(n1-.5)*.05*nf;}
#elif PAT==9 /* tabby */
 {float n=vn(vec3(ax*4.,q.y*4.,q.z*4.));float s=q.z*34.+sin(q.y*14.)*1.+n*4.;if(q.y<uH*.6)s=q.y*52.+n*2.;pm=smoothstep(-.2,.5,sin(s*1.5)-.1)*(.45+.5*vn(q*11.));}
#endif
 col.rgb=mix(col.rgb,uPC,clamp(pm,0.,1.)*vCol.a);`;
const U0 = {};
function material(meta, shell) {
  const m = new THREE.MeshStandardMaterial({roughness: .85, metalness: 0, side: shell ? THREE.FrontSide : THREE.DoubleSide});
  const u = m.userData.u = {uH: {value: (meta.H || 1)}, uSc: {value: 1 / meta.sc}, uPC: {value: new THREE.Color(meta.pcol || 0)}, uPS: {value: meta.ps || 9}, uPV: {value: new THREE.Vector3(...(meta.pv || [1, 0, 0]))}, uFur: {value: meta.fur ?? 1}, uL: {value: 0}, uLen: {value: 0}, uTint: {value: new THREE.Color(1, 1, 1)}};
  if (shell) {m.alphaToCoverage = true; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.ZeroFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor} m.defines = {PAT: meta.pat || 0, TP: meta.tp || 0}; const din = meta.plan === 'dino' || meta.plan === 'flyer'; if (din) m.defines.DINO = 1; if (meta.plan === 'toon') {m.defines.TOON = 1; m.defines.DINO = 1} if (shell) m.defines.SHELL = 1;
  m.customProgramCacheKey = () => 'cr' + (meta.pat || 0) + (shell ? 's' : '') + (din ? 'd' : '') + (meta.tp || '');
  m.onBeforeCompile = s => {Object.assign(s.uniforms, u);
    s.vertexShader = `attribute vec4 aCol;attribute float aFur;varying vec4 vCol;varying vec3 vRest;varying float vFur;varying vec3 vRN;uniform float uSc,uL,uLen;\n` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vCol=aCol;vFur=aFur*2.-1.;vRest=position*uSc;vRN=normal;
      #ifdef SHELL
       transformed+=normal*uL*uLen*clamp(vFur,0.,1.);transformed.y-=uL*uL*uLen*.45*clamp(vFur,0.,1.);
      #endif`);
    s.fragmentShader = `varying vec4 vCol;varying vec3 vRest;varying float vFur;varying vec3 vRN;uniform float uH,uPS,uFur,uL,uSc;uniform vec3 uPV;uniform vec3 uPC,uTint;\n${NOISE}\n` + s.fragmentShader
      .replace('#include <color_fragment>', `vec4 col=vec4(pow(max(vCol.rgb,vec3(0.)),vec3(2.2)),1.);float hgt=0.,shA=1.;float fur=clamp(vFur,0.,1.)*uFur;float gloss=clamp(-vFur,0.,1.);
       ${PATTERN}
       col.rgb*=mix(1.25,1.,smoothstep(0.,.4,fur+gloss));
       col.rgb+=vec3(.011,.0105,.0115)*fur;vec3 N0=normalize(vRN);vec3 fl=vec3(0.,-.55,-1.);fl=normalize(fl-N0*dot(fl,N0)+1e-4);vec3 cr=cross(N0,fl);float st=0.;
       if(fur>.02){vec3 p=vRest;vec3 a=vec3(dot(p,cr)*95.,dot(p,fl)*13.,dot(p,N0)*30.);float n1=vn(a),n2=vn(a*vec3(.37,.5,.5)+9.);st=(n1*.6+n2*.4-.5);col.rgb*=1.+st*.55*fur;hgt+=st*.55*fur;col.rgb*=.93+.14*vn(p*5.);}
       #ifdef SHELL
        if(vFur<.3)discard;vec3 sp=vRest*70.;sp-=fl*uL*2.2;vec2 sc=cell(sp);float ra=.62*(1.-uL*.8);float ew=fwidth(sc.x)+.02;shA=1.-smoothstep(ra-ew,ra+ew,sc.x);if(shA<.08)discard;col.rgb*=.78+.34*uL;
       #endif
       diffuseColor.rgb=col.rgb*uTint;diffuseColor.a=shA;`)
      .replace('#include <aomap_fragment>', `#ifdef DINO
       {vec3 I=reflectedLight.indirectDiffuse;float L=dot(I,vec3(.32,.46,.22));reflectedLight.indirectDiffuse=mix(L*diffuseColor.rgb/max(dot(diffuseColor.rgb,vec3(.32,.46,.22)),.001),I,.3);}
      #endif
 #include <aomap_fragment>`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.62,.95,fur),.12,gloss);')
      .replace('#include <normal_fragment_maps>', `{vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);col.rgb*=1.;float hx=dFdx(hgt)*.028,hy=dFdy(hgt)*.028;float w=clamp(1.6-length(vp)*.045,0.,1.);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*normal-g*w);}`)
      .replace('#include <opaque_fragment>', `
#ifdef TOON
 {float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*fr*.42*(1.-gloss);if(gloss>.97)outgoingLight=vec3(1.15);}
#endif
outgoingLight+=col.rgb*uTint*fur*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*.35;\n#include <opaque_fragment>`)};
  return m;
}
const CACHE = new Map(), PACK = new Map(); let packs = null, base = '';
export const setBase = b => {base = b};   // the learning labs are in another folder
export const usePacks = p => {packs = p};   // the preview keeps several animals in one file
const file = id => {const n = packs && packs[id]; if (!n) return fetch(`${base}models/${id}.json`).then(r => {if (!r.ok) throw new Error(id + ' ' + r.status); return r.json()}); if (!PACK.has(n)) PACK.set(n, fetch(`${base}packs/${n}.json` /* the bakery is in another folder, visit/ */).then(r => {if (!r.ok) throw new Error(n + ' ' + r.status); return r.json()})); return PACK.get(n).then(p => p[id])};
// the small files: points stored as differences and squeezed. The light one has a middle and a far version; the detailed one is fetched when Bolt is near
async function open2(m, q) {const raw = new Uint8Array(await new Response(new Blob([bin(m.z)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = m.n, [x, y, z, k] = q; let at = 0; const take = i => raw.subarray(at, at += m.lens[i]), un = v => (v >> 1) ^ -(v & 1);
  const hi = take(0), lo = take(1), P = new Float32Array(n * 3), O = [x, y, z]; for (let a = 0; a < 3; a++) {let v = 0; for (let i = 0; i < n; i++) {v = v + un(hi[a * n + i] << 8 | lo[a * n + i]) & 65535; P[i * 3 + a] = v * k + O[a]}}
  const plane = (i, st, T) => {const s = take(i), r = new T(n * st); for (let a = 0; a < st; a++) {let v = 0; for (let j = 0; j < n; j++) {v = v + un(s[a * n + j]) & 255; r[j * st + a] = v}} return r}, N = plane(2, 3, Int8Array), C = plane(3, 4, Uint8Array), S = plane(4, 4, Uint8Array), W = plane(5, 4, Uint8Array), fur = new Uint8Array(n); for (let i = 0; i < n; i++) {fur[i] = S[i * 4 + 3]; S[i * 4 + 3] = 0}
  const A = {position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(N, 3, true), aCol: new THREE.BufferAttribute(C, 4, true), aFur: new THREE.BufferAttribute(fur, 1, true), skinIndex: new THREE.BufferAttribute(S, 4), skinWeight: new THREE.BufferAttribute(W, 4, true)};
  return m.tris.map((c, i) => {const b = take(6 + i), I = new Uint16Array(c); let p = 0, top = i ? n : 0; for (let j = 0; j < c; j++) {let d = 0, s = 0, v; do {v = b[p++]; d |= (v & 127) << s; s += 7} while (v > 127); I[j] = top - d; if (!d) top++} const g = new THREE.BufferGeometry(); for (const a in A) g.setAttribute(a, A[a]); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.3; return g})}
export function load(id) {
  if (!CACHE.has(id)) CACHE.set(id, file(id).then(async j => {
    if (j.v === 2) {const [mid, far] = await open2(j.m, j.q); j.geo = [null, mid, far]; j.m = null; j.mat = material(j.meta); j.wait = []; j.full = () => j.fullP ||= file(id + '.hi').then(h => open2(h.m, j.q)).then(([g]) => {j.geo[0] = g; for (const f of j.wait) f(g); j.wait = []}).catch(e => {console.warn('detail', id, e.message); setTimeout(() => {j.fullP = null}, 9000)}); return j}
    const [x, y, z, k] = j.q; j.geo = j.lod.map(l => {const g = new THREE.BufferGeometry(), P = new Uint16Array(bin(l.p)), F = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) {F[i] = P[i] * k + x; F[i + 1] = P[i + 1] * k + y; F[i + 2] = P[i + 2] * k + z}
      const S = new Uint8Array(bin(l.s)), fur = new Uint8Array(l.n); for (let i = 0; i < l.n; i++) {fur[i] = S[i * 4 + 3]; S[i * 4 + 3] = 0}
      g.setAttribute('position', new THREE.BufferAttribute(F, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(bin(l.nr)), 3, true)); g.setAttribute('aCol', new THREE.BufferAttribute(new Uint8Array(bin(l.c)), 4, true)); g.setAttribute('aFur', new THREE.BufferAttribute(fur, 1, true));
      g.setAttribute('skinIndex', new THREE.BufferAttribute(S, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(bin(l.w)), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(bin(l.i)), 1)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.3; return g});
    j.lod = null; j.mat = material(j.meta); return j}));
  return CACHE.get(id);
}
export const SHELLS = 5;
export function instance(j) {
  const g = new THREE.Group(), bones = j.bones.map(([n]) => {const b = new THREE.Bone(); b.name = n; return b}), B = {}, rest = {};
  j.bones.forEach(([n, p, x, y, z], i) => {const q = p < 0 ? [0, 0, 0, 0, 0] : j.bones[p]; bones[i].position.set(x - q[2], y - q[3], z - q[4]); B[n] = bones[i]; rest[n] = bones[i].position.clone(); (p < 0 ? g : bones[p]).add(bones[i])});
  g.updateMatrixWorld(true); const sk = new THREE.Skeleton(bones), mk = (geo, mat) => {const m = new THREE.SkinnedMesh(geo, mat); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; g.add(m); return m};
  const hi = mk(j.geo[0] || j.geo[1], j.mat), lo = mk(j.geo[1], j.mat), far = j.geo[2] ? mk(j.geo[2], j.mat) : null; let full = !!j.geo[0]; if (!full && j.wait) j.wait.push(g => {hi.geometry = g; full = true}); hi.castShadow = lo.castShadow = hi.receiveShadow = lo.receiveShadow = true; lo.visible = false; if (far) {far.visible = false; far.castShadow = far.receiveShadow = true} let sh = null;
  return {g, B, rest, hi, lo, far, meta: j.meta, need: () => {if (!full && j.full) j.full()}, size: new THREE.Vector3(...j.meta.size),
    // level 0: detailed with a soft fur edge; 1: detailed; 2: light; 3: far away
    detail(l) {hi.visible = l < 2; lo.visible = far ? l === 2 : l >= 2; if (far) far.visible = l > 2; const want = l === 0 && (j.meta.fur || 0) > .5 && !j.meta.nofuzz;
      if (want && !sh) {j.shells ||= Array.from({length: SHELLS}, (_, i) => {const m = material(j.meta, true); m.userData.u.uL.value = (i + 1) / SHELLS; m.userData.u.uLen.value = (j.meta.furlen || .035) * j.meta.sc; return m}); sh = j.shells.map(m => {const s = mk(j.geo[0], m); s.receiveShadow = true; return s})}
      if (sh) sh.forEach(s => s.visible = want)}};
}
