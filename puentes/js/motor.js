// Motor de imagen: render con suavizado, oclusión ambiental a media resolución, resplandor y tono de color.
import { THREE, V, uni } from './base.js';

const vs = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const LEE = `uniform sampler2D tD;uniform mat4 uPI;uniform vec2 uR;varying vec2 vUv;
vec3 pos(vec2 u){float d=texture2D(tD,u).x;vec4 p=uPI*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`;
export class Motor {
  constructor(lienzo, Q) {
    this.Q = Q; const r = this.r = new THREE.WebGLRenderer({ canvas: lienzo, antialias: !Q.post, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = Q.post ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.info.autoReset = false;
    this.cam = new THREE.PerspectiveCamera(42, 1, .15, 3200); this.e = new THREE.Scene();
    this.sol = new THREE.DirectionalLight(0xffffff, 3); this.sol.castShadow = true; this.sol.shadow.mapSize.setScalar(Q.sombra); this.e.add(this.sol, this.sol.target);
    if (Q.post) { const q = this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); q.frustumCulled = false; this.sq = new THREE.Scene(); this.sq.add(q); this.cq = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const H = { type: THREE.HalfFloatType, depthBuffer: false }, mk = (fs, u) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
      this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: Q.msaa }); this.rt.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
      this.ao = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.ao2 = this.ao.clone(); this.bl = [0, 1, 2].map(() => [new THREE.WebGLRenderTarget(4, 4, H), new THREE.WebGLRenderTarget(4, 4, H)]);
      const cm = { tD: { value: this.rt.depthTexture }, uPI: { value: new THREE.Matrix4() }, uR: { value: new THREE.Vector2() } };
      this.mAO = mk(LEE + `uniform mat4 uP;uniform float uRad;
void main(){float d=texture2D(tD,vUv).x;if(d>=1.){gl_FragColor=vec4(1.);return;}vec3 p=pos(vUv);vec2 e=1./uR;
 vec3 a=pos(vUv+vec2(e.x,0.))-p,b=p-pos(vUv-vec2(e.x,0.)),c=pos(vUv+vec2(0.,e.y))-p,f=p-pos(vUv-vec2(0.,e.y));
 vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(f.z)?c:f));
 float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));float rad=clamp(uRad*uP[1][1]*.5/-p.z,.004,.16);
 float s=0.;const int N=12;for(int i=0;i<N;i++){float t=(float(i)+ig)/float(N);float an=t*6.2831*3.+ig*6.2831;vec2 o=vec2(cos(an)*uR.y/uR.x,sin(an))*rad*mix(.08,1.,t);vec3 q=pos(vUv+o)-p;float l=length(q);float w=max(dot(q,n)/l-.10,0.)*smoothstep(uRad*1.6,uRad*.3,l);s+=w;}
 float k=1.-clamp(s/float(N)*2.4,0.,1.);k=mix(k,1.,smoothstep(120.,320.,-p.z));gl_FragColor=vec4(k,clamp(-p.z/400.,0.,1.),0.,1.);}`, { ...cm, uP: { value: new THREE.Matrix4() }, uRad: { value: 1.1 } });
      this.mBl = mk(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec2 c=texture2D(t,vUv).xy;float s=c.x,w=1.;for(int i=-4;i<=4;i++){if(i==0)continue;vec2 q=texture2D(t,vUv+d*float(i)).xy;float k=exp(-float(i*i)*.09)*step(abs(q.y-c.y),.0016+c.y*.03);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,c.y,0.,1.);}`, { t: { value: null }, d: { value: new THREE.Vector2() } });
      this.mBr = mk(`uniform sampler2D t;uniform vec2 e;uniform float k;varying vec2 vUv;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);vec3 c=texture2D(t,vUv+o*e).rgb;c=min(c,vec3(12.));if(k>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-k,0.)/max(l,1e-4);}s+=c;}gl_FragColor=vec4(s*.25,1.);}`, { t: { value: null }, e: { value: new THREE.Vector2() }, k: { value: 0 } });
      this.mGa = mk(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 s=texture2D(t,vUv).rgb*.227;s+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;s+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}`, { t: { value: null }, d: { value: new THREE.Vector2() } });
      this.mFi = mk(`uniform sampler2D t,ao,b0,b1,b2;uniform float ex,uAO,uV,uRa;uniform vec2 uSo;uniform vec3 uRc;varying vec2 vUv;
vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(b*v,0.,1.);}
void main(){vec3 c=texture2D(t,vUv).rgb;float k=mix(1.,texture2D(ao,vUv).x,uAO);c*=mix(vec3(k),vec3(1.),dot(c,vec3(.33))*.12);
 c+=(texture2D(b0,vUv).rgb*.5+texture2D(b1,vUv).rgb*.35+texture2D(b2,vUv).rgb*.3)*.32; if(uRa>0.){vec2 dl=(uSo-vUv)*.055;vec2 q=vUv+dl*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float ra=0.,w=1.;for(int i=0;i<14;i++){vec3 s=texture2D(b0,clamp(q,0.,1.)).rgb;ra+=min(max(s.r,max(s.g,s.b)),2.5)*w;w*=.93;q+=dl;}c+=uRc*ra*uRa*.030;} c=aces(c*ex/.6);
 vec2 q=vUv-.5;c*=1.-uV*smoothstep(.25,.95,dot(q,q)*2.2);c=pow(c,vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);
 c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)/255.;gl_FragColor=vec4(c,1.);}`, { t: { value: this.rt.texture }, ao: { value: this.ao.texture }, b0: { value: this.bl[0][0].texture }, b1: { value: this.bl[1][0].texture }, b2: { value: this.bl[2][0].texture }, ex: { value: 1.02 }, uAO: { value: 1 }, uV: { value: .32 }, uRa: { value: 0 }, uSo: { value: new THREE.Vector2() }, uRc: { value: V(1, .86, .62) } });
    }
  }
  tam(w, h, pr) { this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (!this.Q.post) return; const a = Math.max(8, w * pr | 0), b = Math.max(8, h * pr | 0); this.rt.setSize(a, b); this.ao.setSize(a >> 1, b >> 1); this.ao2.setSize(a >> 1, b >> 1); this.bl.forEach((p, i) => p.forEach(t => t.setSize(Math.max(4, a >> (i + 2)), Math.max(4, b >> (i + 2))))); }
  async prepara() { // compila los materiales sin congelar la página (en el móvil son varios segundos)
    const r = this.r; if (this.Q.post) r.setRenderTarget(this.rt); try { await Promise.race([r.compileAsync(this.e, this.cam), new Promise(q => setTimeout(q, 25000))]); } catch (x) { console.warn(x); } r.setRenderTarget(null); }
  pasa(m, rt) { this.quad.material = m; this.r.setRenderTarget(rt); this.r.render(this.sq, this.cq); }
  luz(S) { const s = S.sol, d = V(Math.cos(s.el) * Math.sin(s.az), Math.sin(s.el), Math.cos(s.el) * Math.cos(s.az)); uni.sol.value.copy(d); this.dir = d; this.sol.color.set(s.color); this.sol.intensity = s.int; const R = s.radio; const c = this.sol.shadow.camera; c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = R * 6; c.updateProjectionMatrix(); this.sol.shadow.bias = -.0004; this.sol.shadow.normalBias = R / this.Q.sombra * 2.6; this.sol.shadow.radius = 2.2; this.radio = R; this.eR = 0; this.fo = null; uni.solF.value.set(this.sol.color.r, this.sol.color.g, this.sol.color.b).multiplyScalar(.34); uni.nub.value.set(0, 0, S.nubes ?? .55, 1 / (S.nubeT || 70)); const x = V(0, 1, 0).cross(d).normalize(); this.lx = x; this.ly = d.clone().cross(x); this.centro = V(...(s.centro || [0, 0, 0])); this.sol.target.position.copy(this.centro); this.sol.position.copy(this.centro).addScaledVector(d, R * 3); this.sol.target.updateMatrixWorld(); }
  foco(p, r) { // acerca el mapa de sombras a lo que se mira: más nítidas de cerca. Pasos fijos para que no tiemblen
    const N = [1, .55, .3, .16]; let k = 0; while (k < 3 && r * 1.15 < this.radio * N[k + 1]) k++; if (k < this.eR && r * 1.15 < this.radio * N[this.eR] * 1.25) k = this.eR; const R = this.radio * N[k], q = k ? p : this.centro, paso = k ? R / 5 : 1e-3, a = Math.round(q.dot(this.lx) / paso) * paso, b = Math.round(q.dot(this.ly) / paso) * paso, c = Math.round(q.dot(this.dir) / paso) * paso, cl = [k, a, b, c].join(); if (cl === this.fo) return; this.fo = cl; this.eR = k; const s = this.sol, m = s.shadow.camera; m.left = m.bottom = -R; m.right = m.top = R; m.near = 1; m.far = this.radio * 6; m.updateProjectionMatrix(); s.shadow.normalBias = R / this.Q.sombra * 2.6; const C = V().addScaledVector(this.lx, a).addScaledVector(this.ly, b).addScaledVector(this.dir, c); s.target.position.copy(C); s.position.copy(C).addScaledVector(this.dir, this.radio * 3); s.target.updateMatrixWorld(); s.updateMatrixWorld(); this.obliga = 1; }
  dibuja(mundo, sombras) {
    const { r, cam, e } = this; r.info.reset(); cam.updateMatrixWorld(); r.shadowMap.needsUpdate = sombras || !!this.obliga; this.obliga = 0; uni.nub.value.x = uni.tiempo.value * 2.4; uni.nub.value.y = uni.tiempo.value * 1.1;
    mundo?.sigue(cam); if (mundo && this.Q.reflejo) mundo.reflejarCon(r, e, cam); // el primer render del cuadro es el que refresca las sombras
    if (!this.Q.post) { r.setRenderTarget(null); r.render(e, cam); return; }
    r.setRenderTarget(this.rt); r.clear(); r.render(e, cam); const a = this.mAO.uniforms; a.uPI.value.copy(cam.projectionMatrixInverse); a.uP.value.copy(cam.projectionMatrix); a.uR.value.set(this.ao.width, this.ao.height);
    this.pasa(this.mAO, this.ao); const b = this.mBl.uniforms; b.t.value = this.ao.texture; b.d.value.set(1 / this.ao.width, 0); this.pasa(this.mBl, this.ao2); b.t.value = this.ao2.texture; b.d.value.set(0, 1 / this.ao.height); this.pasa(this.mBl, this.ao);
    let src = this.rt; this.bl.forEach((p, i) => { const u = this.mBr.uniforms; u.t.value = src.texture; u.e.value.set(.5 / p[0].width, .5 / p[0].height); u.k.value = i ? 0 : 1.15; this.pasa(this.mBr, p[0]); const g = this.mGa.uniforms; g.t.value = p[0].texture; g.d.value.set(1 / p[0].width, 0); this.pasa(this.mGa, p[1]); g.t.value = p[1].texture; g.d.value.set(0, 1 / p[0].height); this.pasa(this.mGa, p[0]); src = p[0]; });
    { const u = this.mFi.uniforms, p = V().copy(this.dir).multiplyScalar(500).add(cam.position).project(cam), f = V(0, 0, -1).applyQuaternion(cam.quaternion).dot(this.dir); u.uSo.value.set(p.x * .5 + .5, p.y * .5 + .5); u.uRa.value = f > .15 ? Math.min(1, (f - .15) * 1.8) : 0; }
    this.pasa(this.mFi, null);
  }
}
