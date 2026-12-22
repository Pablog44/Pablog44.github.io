// Mil arcos VII · gafas de realidad virtual.
// Pensado para usarlas con el PC (Link, Air Link, Steam Link, Virtual Desktop):
// la sala la dibuja la tarjeta gráfica del ordenador y la nitidez sube sola hasta donde llegue.
const q=s=>document.querySelector(s),espera=ms=>new Promise(r=>setTimeout(r,ms));
const limite=(p,ms,v)=>Promise.race([p,espera(ms).then(()=>v)]);
const entre=(v,a,b)=>Math.min(b,Math.max(a,v));
const leer=(k,v)=>{try{return localStorage.getItem('mil-arcos.'+k)??v}catch{return v}};
const guardar=(k,v)=>{try{localStorage.setItem('mil-arcos.'+k,v)}catch{}};
const AUTONOMAS=/OculusBrowser|Quest|Pico|Wolvic/i.test(navigator.userAgent);

/* ---------- carga que no se queda parada ---------- */
let cargando=true,recuperando=false,arrancando=false,compatible=false,perdidas=0,sesion=null;
export const ocupadas=()=>!!sesion||arrancando||recuperando;

// Con las gafas puestas la ventana del PC puede quedar tapada y entonces no hay fotogramas: no se espera por ellos.
export function pronto(fn){let ya=false;const ir=()=>{if(!ya){ya=true;fn()}};requestAnimationFrame(()=>requestAnimationFrame(ir));setTimeout(ir,300)}

export async function valla(gl,max=4000){
 const s=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0),t=performance.now();gl.flush();
 while(s&&!gl.isContextLost()&&performance.now()-t<max){
  const e=gl.clientWaitSync(s,0,0);
  if(e===gl.ALREADY_SIGNALED||e===gl.CONDITION_SATISFIED||e===gl.WAIT_FAILED)break;
  await espera(8);
 }
 if(s)gl.deleteSync(s);
}

let soporte=null;
async function mirar(){
 if(!navigator.xr||!window.isSecureContext)return soporte=false;
 try{soporte=await navigator.xr.isSessionSupported('immersive-vr')}catch{soporte=false}
 return soporte;
}
const primera=mirar();

// Link puede obligar al navegador a cambiar de tarjeta gráfica, y eso tira el contexto de dibujo.
// Se pide antes de compilar nada; así, si ocurre, ocurre aquí y no a mitad del concierto.
async function hacerCompatible(gl){
 if(compatible||!gl.makeXRCompatible)return;
 const c=gl.canvas,volver=new Promise(r=>c.addEventListener('webglcontextrestored',r,{once:true}));
 const caer=new Promise(r=>c.addEventListener('webglcontextlost',()=>r('perdido'),{once:true}));
 const pide=gl.makeXRCompatible().then(()=>{compatible=true;return'bien'},()=>'mal');
 const r=await Promise.race([pide,caer,espera(6000)]);
 if(r==='perdido'||gl.isContextLost()){await limite(volver,9000);await limite(pide,1500)}
}

async function compilar(or){
 const t0=performance.now(),antes=Math.max(1500,+leer('compilacion',7000)||7000);
 const reloj=setInterval(()=>{
  const s=performance.now()-t0;
  window.progresoSala(82+13*(1-Math.exp(-1.9*s/antes)),s<1500?'Preparando los reflejos y la iluminación…':
   'Preparando tu tarjeta gráfica… '+Math.round(s/1000)+' s. Suele tardar solo la primera vez.');
 },250);
 try{await or.prepararGPU()}finally{clearInterval(reloj)}
 const d=performance.now()-t0;if(d>1500)guardar('compilacion',Math.round(d));
}

export async function preparar(or){
 const gl=or.renderer.getContext();
 // quien ya usó las gafas espera un poco más a que respondan; los demás no notan nada
 if(await limite(primera,leer('gafas','')?4000:500,false))await hacerCompatible(gl);
 for(let i=0;i<3;i++){
  const n=perdidas;let fallo=null;
  try{await compilar(or)}catch(e){fallo=e}
  if(!gl.isContextLost()&&n===perdidas){if(fallo)throw fallo;break}
  for(let k=0;k<90&&gl.isContextLost();k++)await espera(100);
  if(gl.isContextLost())throw Error('La tarjeta gráfica no ha vuelto');
 }
 cargando=false;
}

export function vigilar(lienzo,reabrir){
 let aviso=0;
 lienzo.addEventListener('webglcontextlost',()=>{
  perdidas++;if(cargando)return;
  recuperando=true;sesion?.end().catch(()=>{});
  document.body.classList.remove('listo');
  window.progresoSala(82,'Recuperando la sala…');
  clearTimeout(aviso);aviso=setTimeout(()=>window.falloSala('El navegador ha perdido la tarjeta gráfica. Vuelve a intentarlo.'),12000);
 });
 lienzo.addEventListener('webglcontextrestored',()=>{
  if(cargando)return;clearTimeout(aviso);
  setTimeout(async()=>{
   try{await reabrir(compilar);recuperando=false;document.body.classList.add('listo')}
   catch(e){console.error(e);window.falloSala('No se pudo recuperar la sala. Vuelve a intentarlo.')}
  },0);
 });
}

/* ---------- tabla de grupos de bombillas (antes la calculaba cada píxel) ---------- */
const mod=(a,n)=>a-n*Math.floor(a/n);
export function tablaGrupos(d,modo,paso){
 modo=Math.trunc(modo);
 for(let j=0;j<96;j++)for(let i=0;i<64;i++){
  const x=(i-32)/2,z=(j-48)/2,horizontal=x!==Math.floor(x),fila=horizontal?z:x,nave=Math.floor(horizontal?x:z);
  let g=mod(fila+3*nave,8)+(horizontal?0:8),h=g,corre=255;
  const carril=nave+(horizontal?0:5),fondo=horizontal?-fila:fila;
  if(modo>=50){
   const a=Math.floor(x),b=Math.floor(z);
   g=[a,0,horizontal?2*a:2*b+1,a+b,Math.abs(a)+Math.abs(b),a-b,nave,mod(a,4)+4*mod(b,4),Math.floor(Math.hypot(a,b)),mod(Math.floor((a+12)*16/25)-8,16)][modo-50]??a;
   g=h=mod(g,16);
  }else if(modo>=16){
   g=h=fondo;
   const lazo=[35,36,37,47].includes(modo);
   if(modo<=31||lazo){corre=mod((5+paso)*carril,16);if(modo<=31)g+=2*carril}
   if(lazo){g+=2*carril;h+=2*carril}
   if([38,39,45,46].includes(modo))g=h=g+carril;
   if(modo===40)g=h=carril;
   if(modo===41)g=h=Math.floor(fondo*.5)+carril;
   if([42,43,49].includes(modo))g=h=g+Math.abs(nave);
   if(modo===44)g=h=Math.floor(Math.hypot(x-.5,z-.5));
   if(modo===48)g=h=Math.abs(fondo)+Math.abs(nave);
   g=mod(g,16);h=mod(h,16);
  }
  const k=4*(j*64+i);d[k]=Math.trunc(g);d[k+1]=Math.trunc(h);d[k+2]=corre;d[k+3]=255;
 }
}

/* ---------- sombreadores de las gafas ---------- */
const REDUCE=`uniform sampler2D src;
uniform vec2 res,parte,borde;
out vec4 fragColor;
vec3 m(vec2 p){return texture(src,min(p*parte,borde)).rgb;}
void main(){
vec2 uv=gl_FragCoord.xy/res,r=.67/res;
vec3 c=m(uv)*.25+(m(uv+r)+m(uv-r)+m(uv+vec2(r.x,-r.y))+m(uv+vec2(-r.x,r.y)))*.0625;
c+=(m(uv+vec2(r.x,0))+m(uv-vec2(r.x,0))+m(uv+vec2(0,r.y))+m(uv-vec2(0,r.y)))*.125;
fragColor=vec4(c,1.);
}
`,MONTA=`uniform sampler2D src,b1,b2,b3,b4,b5;
uniform vec4 zona,campo,tang,grade;
uniform vec2 parte[6];
uniform vec2 borde[6];
uniform vec2 px;
uniform float visor,velo;
out vec4 fragColor;
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 lee(vec2 p){vec3 c=texture(src,clamp(p,.5*px,borde[0])).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
float luz(vec3 c){return sqrt(dot(c,vec3(.299,.587,.114)));}
vec3 bordes(vec2 p){
vec3 m=lee(p);
float lm=luz(m),a=luz(lee(p+vec2(-.5,.5)*px)),b=luz(lee(p+vec2(.5,.5)*px)),c=luz(lee(p+vec2(-.5,-.5)*px)),d=luz(lee(p+vec2(.5,-.5)*px));
float lo=min(lm,min(min(a,b),min(c,d))),hi=max(lm,max(max(a,b),max(c,d)));
if(hi-lo<max(.035,hi*.11))return m;
vec2 dir=vec2(c+d-a-b,b+d-a-c);
dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+max((a+b+c+d)*.03,.008)),-6.,6.)*px;
vec3 u=.5*(lee(p-dir*.1667)+lee(p+dir*.1667));
vec3 v=.5*u+.25*(lee(p-dir*.5)+lee(p+dir*.5));
float lv=luz(v);
return lv<lo||lv>hi?u:v;
}
vec3 suave(sampler2D t,vec2 uv,int i){
vec2 n=vec2(textureSize(t,0)),s=uv*parte[i]*n-.5,f=fract(s),e=floor(s)+.5;
vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3;
vec2 g0=w0+w1,g1=w2+w3,h0=(e-1.+w1/g0)/n,h1=(e+1.+w3/g1)/n,k=borde[i];
return g0.y*(g0.x*texture(t,min(h0,k)).rgb+g1.x*texture(t,min(vec2(h1.x,h0.y),k)).rgb)
+g1.y*(g0.x*texture(t,min(vec2(h0.x,h1.y),k)).rgb+g1.x*texture(t,min(h1,k)).rgb);
}
void main(){
vec2 t=tang.xy+tang.zw*(gl_FragCoord.xy-zona.xy)/zona.zw;
vec2 uv=(atan(t/visor)-campo.xy)/campo.zw,p=uv*parte[0];
vec3 raw=bordes(p);
raw/=max(.004,1.-max(raw.r,max(raw.g,raw.b)));
float r=texture(src,min(p,borde[0])).a;
vec3 c1=texture(b1,min(uv*parte[1],borde[1])).rgb,c2=texture(b2,min(uv*parte[2],borde[2])).rgb,c3=suave(b3,uv,3);
if(r>.001){
vec3 haze=mix(mix(c1,c2,smoothstep(.04,.44,r)),c3,smoothstep(.36,1.,r));
raw=mix(raw,haze,smoothstep(0.,.56,r)*.92);
}
vec3 glow=c1*.16+c2*.23+c3*.23+suave(b4,uv,4)*.24+suave(b5,uv,5)*.32;
vec3 col=max(vec3(0.),raw-.009)+glow*grade.y;
col*=grade.x*(1.-.13*min(1.5,dot(t,t)));
col=pow(film(col),vec3(.4545));
col=mix(vec3(dot(col,vec3(.27,.58,.15))),col,1.08);
float ruido=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
fragColor=vec4(clamp((col*grade.z+ruido*.005)*(1.-velo),0.,1.),1.);
}
`,PIEZA_V=`uniform mat4 pv,modelo;
in vec3 position;
out vec2 uv;
void main(){uv=position.xy+.5;gl_Position=pv*modelo*vec4(position,1.);}`,
PIEZA_F=`precision highp float;
uniform sampler2D mapa;
uniform int tipo;
uniform float brillo;
in vec2 uv;
out vec4 fragColor;
float astro(vec2 p){p=abs(p);return min(max(p.x,p.y),dot(p,vec2(.70710678)));}
void main(){
vec2 p=uv*2.-1.;
float r=length(p);
vec3 oro=vec3(1.,.83,.52);
if(tipo==0){fragColor=texture(mapa,uv);return;}
if(tipo==1){fragColor=vec4(oro,brillo*(1.-abs(p.y))*(1.-uv.x)*.85);return;}
if(tipo==2){fragColor=vec4(oro,brillo*(smoothstep(.1,.0,abs(r-.82))+.5*smoothstep(.09,.0,abs(astro(p)-.42))+.16*smoothstep(1.,.3,r)));return;}
float s=astro(p),a=smoothstep(.09,.0,abs(s-.6))+smoothstep(.09,.0,abs(astro(mat2(.924,-.383,.383,.924)*p)-.36))+smoothstep(.2,.08,r);
fragColor=vec4(mix(oro,vec3(1.),smoothstep(.25,.0,r)),min(1.,a+.28*smoothstep(1.,.0,r))*brillo);
}
`;

/* ---------- el concierto dentro de las gafas ---------- */
export function montar(api){
 const {or,audio,obras}=api,{renderer,uniforms:U,escena,camara,RT,Malla,Escena,Material,Geometria,Atributo,Lienzo,pase}=or;
 const gl=renderer.getContext(),paneles=['#gafas','#gafas2'].map(q);
 const V=.85,SUBE=1.5;
 let nitidez=leer('nitidez','auto'),giro=leer('giro','saltos');
 let reduce,monta,ui,piezas,mapa,marco,espacio,dianas=null,alto=[0,0],listas=null;
 let razon=AUTONOMAS?.35:entre(+leer('razon',.85)||.85,.45,SUBE),estado=null;

 /* preparación en segundo plano, para que al ponerse las gafas ya esté todo compilado */
 function crear(){
  reduce=pase(REDUCE,['src','res','parte','borde']);
  monta=pase(MONTA,['src','b1','b2','b3','b4','b5','zona','campo','tang','grade','parte','borde','px','visor','velo']);
  const g=new Geometria();g.setAttribute('position',new Atributo(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0]),3));
  mapa=new Lienzo(panel.lienzo);mapa.generateMipmaps=false;mapa.minFilter=1006;
  ui=new Escena();
  piezas=[0,1,1,2,2,3,3].map((tipo,i)=>{
   const m=new Material({glslVersion:'300 es',vertexShader:PIEZA_V,fragmentShader:PIEZA_F,transparent:true,depthTest:false,depthWrite:false,side:2,
    uniforms:{pv:{value:null},modelo:{value:null},mapa:{value:mapa},tipo:{value:tipo},brillo:{value:1}}});
   const o=new Malla(g,m);o.frustumCulled=false;o.renderOrder=i;ui.add(o);return o;
  });
 }
 function alistar(){
  return listas||=(async()=>{
   if(!ui)crear();
   const t=new RT(4,4,{depthBuffer:false});renderer.setRenderTarget(t);
   const p=[reduce.scene,monta.scene,ui].map(s=>renderer.compileAsync(s,camara));
   renderer.setRenderTarget(null);await Promise.all(p);t.dispose();
   // las luces de las otras obras, una a una, para que cambiar de música no dé tirones
   (async()=>{for(const o of obras){await espera(500);await api.luces(o.id).catch(()=>{})}})();
  })().catch(e=>{listas=null;throw e});
 }

 /* ----- botones de la página ----- */
 const ayuda=q('#ayudaGafas'),estadoTxt=q('#estadoGafas'),entrarB=q('#entrarGafas'),fuera=q('#enGafas');
 function pintarBotones(){
  const movil=matchMedia('(pointer:coarse)').matches&&!AUTONOMAS;
  for(const b of paneles){b.hidden=movil||!navigator.xr;b.classList.toggle('lista',!!soporte)}
  entrarB.disabled=!soporte;
  estadoTxt.textContent=!navigator.xr?'Este navegador no tiene realidad virtual. En el PC usa Chrome o Edge.':
   soporte?'Gafas detectadas. Ya puedes entrar.':'Buscando las gafas… Se detectan solas en cuanto Link esté activo.';
 }
 async function revisar(){
  await mirar();pintarBotones();
  if(soporte&&!listas&&!ocupadas()){await hacerCompatible(gl);if(!gl.isContextLost()&&!recuperando)alistar().catch(console.error)}
  return soporte;
 }
 navigator.xr?.addEventListener?.('devicechange',revisar);
 addEventListener('focus',()=>{if(!soporte&&!ocupadas())revisar()});
 setInterval(()=>{if(ayuda.open&&!soporte&&!ocupadas())revisar()},3000);
 for(const b of paneles)b.onclick=async()=>{if(soporte)entrar();else{pintarBotones();ayuda.showModal();if(await revisar())entrarB.focus()}};
 entrarB.onclick=()=>{ayuda.close();entrar()};
 q('#cerrarGafas').onclick=()=>ayuda.close();
 q('#salirGafas').onclick=()=>{if(sesion)sesion.end();else{cancelado=true;fin()}};
 const selector=q('#nitidez');selector.value=nitidez;
 selector.onchange=()=>{nitidez=selector.value;guardar('nitidez',nitidez);panel.sucio=true};
 addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!q('dialog[open]')&&!ocupadas()&&!q('#gafas').hidden)q('#gafas').click()});
 gl.canvas.addEventListener('webglcontextrestored',()=>{listas=null;dianas=null;marco=null});

 /* ----- entrar y salir ----- */
 let cancelado=false,cuenta=0,sonaba=false;
 function mensaje(t){fuera.hidden=false;q('#textoGafas').textContent=t}
 async function entrar(){
  if(ocupadas())return;
  arrancando=true;cancelado=false;document.exitPointerLock?.();
  const t0=performance.now();mensaje('Abriendo las gafas…');
  clearInterval(cuenta);cuenta=setInterval(()=>{const s=Math.round((performance.now()-t0)/1000);
   if(s>=5)mensaje('Esperando a las gafas… '+s+' s. Con algunas versiones de Meta Horizon Link el arranque puede tardar cerca de un minuto; no cierres la página.')},1000);
  let nueva=null;
  try{
   nueva=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','hand-tracking']});
   if(cancelado){nueva.end();return}
   await hacerCompatible(gl);await alistar();
   if(gl.isContextLost())throw Error('contexto perdido');
   await iniciar(nueva);
   clearInterval(cuenta);mensaje('El concierto está en las gafas.');
  }catch(e){
   console.error(e);nueva?.end().catch(()=>{});
   if(!cancelado){fin();api.aviso(e.name==='NotAllowedError'?'El navegador no ha dado permiso para usar las gafas.':'No se pudieron abrir las gafas. Comprueba que Link está activo y vuelve a intentarlo.')}
  }
 }
 async function iniciar(s){
  s.addEventListener('end',fin,{once:true});
  const nativa=XRWebGLLayer.getNativeFramebufferScaleFactor?.(s)||1;
  const capa=new XRWebGLLayer(s,gl,{antialias:false,depth:false,stencil:false,alpha:false,ignoreDepthValues:true,framebufferScaleFactor:AUTONOMAS?1:entre(nativa,1,1.4)});
  s.updateRenderState({baseLayer:capa});
  let suelo=1;espacio=await s.requestReferenceSpace('local-floor').catch(()=>{suelo=0;return s.requestReferenceSpace('local')});
  marco=new RT(capa.framebufferWidth,capa.framebufferHeight,{depthBuffer:false,stencilBuffer:false});
  renderer.setRenderTargetFramebuffer(marco,capa.framebuffer);
  Object.assign(viaje,{capa,suelo,empezar:true,ultimo:0,alza:0,velo:1,pulsos:{},apunta:null,previas:{}});
  Object.assign(ritmo,{hz:s.frameRate||0,pasos:[],gpu:0,margen:.74,perdidos:0,cuadros:0,desde:0,limpio:0,techo:9,doble:false,quieto:0});
  s.addEventListener('selectstart',pulsar);s.addEventListener('selectend',soltar);
  s.addEventListener('visibilitychange',()=>{if(s.visibilityState==='hidden'){sonaba=!audio.paused;audio.pause()}else if(sonaba){sonaba=false;api.tocar()}});
  sesion=s;arrancando=false;guardar('gafas',1);s.requestAnimationFrame(cuadro);
 }
 function fin(){
  clearInterval(cuenta);fuera.hidden=true;sesion=null;arrancando=false;viaje.capa=null;panel.abierto=false;
  if(dianas){dianas.forEach(d=>d.dispose());dianas=null}
  if(nitidez==='auto'&&!AUTONOMAS)guardar('razon',razon.toFixed(2));
  renderer.setRenderTarget(null);
  if(!recuperando){or.size();api.reanudar()}
 }

 /* ----- posición y mandos ----- */
 const viaje={x:3.2,z:4.96,yaw:0,alza:0,velo:0,capa:null,suelo:1,empezar:false,ultimo:0,pulsos:{},previas:{},apunta:null,lugar:0};
 const LUGARES=[[3.2,4.96,0,0],[3.2,17.6,0,0],[9.6,16.4,0,0],[-8.7,3.72,-15,0],[3.2,30.8,0,0],[4.69,1.9,0,4.1],[-16,6.14,0,0],[3.2,3.2,45,0]];
 const aMundo=(x,z)=>{const c=Math.cos(viaje.yaw),s=Math.sin(viaje.yaw);return[x*c-z*s,x*s+z*c]};
 const cabeza={x:0,y:1.64,z:0,yaw:0},piso=()=>-viaje.alza-(viaje.suelo?0:1.64);
 function mirando(m){return Math.abs(m[9])<.94?Math.atan2(-m[8],m[10]):Math.atan2(m[4]*Math.sign(m[9]),-m[6]*Math.sign(m[9]))}
 function colocar(x,z,grados,alza=0){
  if(grados!==null)viaje.yaw=grados*Math.PI/180-cabeza.yaw;
  const[a,b]=aMundo(cabeza.x,cabeza.z);viaje.x=x-a;viaje.z=z-b;viaje.alza=alza;
 }
 function girar(rad){const[a,b]=aMundo(cabeza.x,cabeza.z),x=viaje.x+a,z=viaje.z+b;viaje.yaw+=rad;const[c,d]=aMundo(cabeza.x,cabeza.z);viaje.x=x-c;viaje.z=z-d}
 function mover(dx,dz){
  const[a,b]=aMundo(cabeza.x,cabeza.z);let x=viaje.x+a+dx,z=viaje.z+b+dz;
  const i=Math.round(x/6.4),j=Math.round(z/6.4),u=x-i*6.4,v=z-j*6.4,r=Math.hypot(u,v),R=cabeza.y-piso()>3.3?1.05:.78;
  if(r<R&&Math.abs(i)<=12&&j>=-19&&j<=20){x=i*6.4+R*u/Math.max(1e-4,r);z=j*6.4+R*v/Math.max(1e-4,r)}
  viaje.x=entre(x,-82.4,82.4)-a;viaje.z=entre(z,-127.2,133.6)-b;
 }
 const siguienteLugar=()=>{viaje.lugar=(viaje.lugar+1)%LUGARES.length;colocar(...LUGARES[viaje.lugar]);viaje.velo=1};
 const tocarOParar=()=>{if(audio.paused){if(audio.ended)audio.currentTime=0;api.tocar()}else audio.pause();panel.sucio=true};
 const poner=i=>{const n=obras.length;api.cambiar((i+n)%n);api.tocar();panel.sucio=true};
 audio.addEventListener('ended',()=>{if(sesion)poner(api.obra().id+1)});

 function mandos(dt){
  let ax=0,ay=0,gx=0,gy=0,corre=false;
  for(const s of sesion.inputSources){
   const g=s.gamepad;if(!g||s.hand)continue;
   const e=g.axes,x=e.length>=4?e[2]:e[0]||0,y=e.length>=4?e[3]:e[1]||0,b=i=>!!g.buttons[i]?.pressed,k=s.handedness;
   const nuevo=(i,n)=>{const v=b(i),a=viaje.previas[k+n];viaje.previas[k+n]=v;return v&&!a};
   if(k==='right'){gx=x;gy=y}else{ax=x;ay=y}
   if(b(1))corre=true;
   if(nuevo(4,'a'))tocarOParar();
   if(nuevo(5,'b')||g.buttons.length<6&&nuevo(1,'c'))panel.abierto?panel.cerrar():panel.abrir();
  }
  const m=Math.hypot(ax,ay);
  if(m>.16){
   const f=(m-.16)/.84*(corre?6.4:2.6)*dt/m,yaw=viaje.yaw+cabeza.yaw,s=Math.sin(yaw),c=Math.cos(yaw);
   mover((-s*ay+c*ax)*f,(c*ay+s*ax)*f);
  }
  if(giro==='continuo'){if(Math.abs(gx)>.2)girar(gx*1.9*dt)}
  else if(Math.abs(gx)>.65&&Math.abs(gx)>Math.abs(gy)){if(!viaje.previas.giro){viaje.previas.giro=true;girar(Math.sign(gx)*Math.PI/6);viaje.velo=Math.max(viaje.velo,.35)}}
  else if(Math.abs(gx)<.35)viaje.previas.giro=false;
  if(Math.abs(gy)>.6&&Math.abs(gy)>1.6*Math.abs(gx))viaje.alza=entre(viaje.alza-gy*1.7*dt,0,7);
 }

 /* rayo de cada mando: contra el panel o contra el suelo */
 function rayo(s,frame){
  const p=frame.getPose(s.targetRaySpace,espacio);if(!p)return null;
  const m=p.transform.matrix,o=[m[12],m[13],m[14]],d=[-m[8],-m[9],-m[10]],r={m,o,d,largo:0,panel:null,suelo:null};
  if(panel.abierto){
   const M=panel.modelo,n=[M[8],M[9],M[10]],den=d[0]*n[0]+d[1]*n[1]+d[2]*n[2];
   if(den<-1e-3){
    const t=((M[12]-o[0])*n[0]+(M[13]-o[1])*n[1]+(M[14]-o[2])*n[2])/den;
    if(t>0){const h=[0,1,2].map(i=>o[i]+d[i]*t-M[12+i]);
     const u=(h[0]*M[0]+h[1]*M[1]+h[2]*M[2])/panel.ancho**2+.5,v=(h[0]*M[4]+h[1]*M[5]+h[2]*M[6])/panel.alto**2+.5;
     if(u>=0&&u<=1&&v>=0&&v<=1){r.panel=[u*panel.lienzo.width,(1-v)*panel.lienzo.height];r.largo=t}}
   }
  }
  if(!r.panel&&d[1]<-.05){const t=(piso()-o[1])/d[1];if(t>0&&t*Math.hypot(d[0],d[2])<13){r.suelo=[o[0]+d[0]*t,piso(),o[2]+d[2]*t];r.largo=t}}
  return r;
 }
 function pulsar(ev){
  const s=ev.inputSource,r=rayo(s,ev.frame);if(!r)return;
  if(r.panel){panel.pulsar(...r.panel);viaje.apunta=null;return}
  if(s.hand||!s.gamepad){const t=performance.now();if(t-(viaje.pulsos[s.handedness]||0)<420){panel.abierto?panel.cerrar():panel.abrir();viaje.apunta=null;return}viaje.pulsos[s.handedness]=t}
  viaje.apunta=s;
 }
 function soltar(ev){
  if(viaje.apunta!==ev.inputSource)return;viaje.apunta=null;
  const r=rayo(ev.inputSource,ev.frame);if(!r?.suelo)return;
  mover(...aMundo(r.suelo[0]-cabeza.x,r.suelo[2]-cabeza.z));viaje.alza=0;viaje.velo=1;
 }

 /* ----- nitidez según la potencia que sobre ----- */
 const ritmo={hz:0,pasos:[],gpu:0,margen:.74,perdidos:0,cuadros:0,desde:0,limpio:0,techo:9,doble:false,quieto:0};
 const crono={ext:null,cola:[],libres:[],activa:null,
  abrir(){this.ext||=gl.getExtension('EXT_disjoint_timer_query_webgl2');if(!this.ext||this.cola.length>5)return;
   this.activa=this.libres.pop()||gl.createQuery();gl.beginQuery(this.ext.TIME_ELAPSED_EXT,this.activa)},
  cerrar(){if(!this.activa)return;gl.endQuery(this.ext.TIME_ELAPSED_EXT);this.cola.push(this.activa);this.activa=null},
  leer(){if(!this.ext)return;const roto=gl.getParameter(this.ext.GPU_DISJOINT_EXT);
   while(this.cola.length&&gl.getQueryParameter(this.cola[0],gl.QUERY_RESULT_AVAILABLE)){
    const c=this.cola.shift(),ms=gl.getQueryParameter(c,gl.QUERY_RESULT)/1e6;this.libres.push(c);
    if(!roto&&ms>.05)ritmo.gpu=ritmo.gpu?ritmo.gpu*.88+ms*.12:ms}}};
 gl.canvas.addEventListener('webglcontextlost',()=>Object.assign(crono,{ext:null,cola:[],libres:[],activa:null}));
 function regular(t,paso){
  const r=ritmo;
  if(!r.hz){if(paso>2&&paso<80)r.pasos.push(paso);
   if(r.pasos.length<90)return;
   const m=1000/r.pasos.sort((a,b)=>a-b)[45],f=[72,80,90,120,144];r.hz=[...f,...f.map(v=>v/2)].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);if(r.hz<72){r.doble=r.hz===60;r.hz*=2}}
  r.cuadros++;if(paso>1550/r.hz)r.perdidos++;
  if(!r.desde)r.desde=t;if(t-r.desde<500)return;
  // unas gafas de 60 Hz de verdad: va siempre a la mitad aunque a la gráfica le sobre
  if(r.doble&&r.perdidos>.9*r.cuadros&&r.gpu<450/r.hz){if(++r.quieto>4){r.doble=false;r.hz=60;r.perdidos=0;r.margen=.74}}else r.quieto=0;
  const mal=r.perdidos/r.cuadros,meta=1000/r.hz*r.margen;
  r.limpio=mal>.03?0:r.limpio+t-r.desde;r.desde=t;r.perdidos=r.cuadros=0;
  if(mal>.3){r.margen=Math.max(.42,r.margen*.94);r.techo=razon}else if(r.limpio>20000){r.margen=Math.min(.74,r.margen*1.02);r.techo+=.02}
  if(nitidez!=='auto')return;
  let n=razon;
  if(r.gpu){const f=Math.sqrt(meta/r.gpu);if(f<.97)n*=Math.max(.82,f);else if(f>1.05)n*=Math.min(1.05,Math.sqrt(f))}
  else if(mal>.2)n*=.9;else if(r.limpio>2500)n=Math.min(n*1.04,r.techo*.97);
  n=entre(n,AUTONOMAS?.2:.4,AUTONOMAS?.8:SUBE);
  if(Math.abs(n-razon)>.012){r.gpu*=(n/razon)**2;razon=n;panel.sucio=true}
 }

 /* ----- dibujo ----- */
 const dibuja=(p,d)=>{renderer.setRenderTarget(d);renderer.render(p.scene||p,camara)};
 function ojo(vista,vp){
  const P=vista.projectionMatrix,m=vista.transform.matrix;
  const l=(P[8]-1)/P[0],r=(P[8]+1)/P[0],b=(P[9]-1)/P[5],t=(P[9]+1)/P[5];
  const a0=Math.atan(l/V),a1=Math.atan(r/V),b0=Math.atan(b/V),b1=Math.atan(t/V),campo=[a0,b0,a1-a0,b1-b0];
  const f=nitidez==='auto'?razon:+nitidez,kx=vp.width*V*(a1-a0)/(r-l),ky=vp.height*V*(b1-b0)/(t-b);
  const tope=nitidez==='auto'?(AUTONOMAS?.8:SUBE):f,W=Math.min(4096,Math.ceil(kx*tope/32)*32),H=Math.min(4096,Math.ceil(ky*tope/32)*32);
  if(!dianas||W>alto[0]||H>alto[1]||W<alto[0]*.7){
   dianas?.forEach(d=>d.dispose());alto=[W,H];
   dianas=Array.from({length:6},(_,i)=>new RT(Math.max(1,W>>i),Math.max(1,H>>i),{depthBuffer:false,stencilBuffer:false,type:1016,magFilter:1006,minFilter:1006}));
  }
  const w=entre(Math.round(kx*f/8)*8,64,alto[0]),h=entre(Math.round(ky*f/8)*8,64,alto[1]);
  const vivo=dianas.map((d,i)=>{const v=[Math.max(1,w>>i),Math.max(1,h>>i)];d.viewport.set(0,0,v[0],v[1]);return v});
  const parte=vivo.map((v,i)=>[v[0]/dianas[i].width,v[1]/dianas[i].height]),borde=vivo.map((v,i)=>[(v[0]-.5)/dianas[i].width,(v[1]-.5)/dianas[i].height]);
  const c=Math.cos(viaje.yaw),s=Math.sin(viaje.yaw),g=(x,y,z)=>[x*c-z*s,y,x*s+z*c];
  const[ex,ez]=aMundo(m[12],m[14]);
  U.eye.value=[viaje.x+ex,entre(m[13]-piso(),.06,9.7),viaje.z+ez];
  U.front.value=g(-m[8],-m[9],-m[10]);U.rightV.value=g(m[0],m[1],m[2]);U.upV.value=g(m[4],m[5],m[6]);
  U.campo.value=campo;U.visor.value=V;U.res.value=[w,h];
  dibuja(escena,dianas[0]);
  const R=reduce.uniforms;
  for(let i=1;i<6;i++){R.src.value=dianas[i-1].texture;R.res.value=vivo[i];R.parte.value=parte[i-1];R.borde.value=borde[i-1];dibuja(reduce,dianas[i])}
  const M=monta.uniforms;
  for(let i=0;i<6;i++)M[i?'b'+i:'src'].value=dianas[i].texture;
  M.zona.value=[vp.x,vp.y,vp.width,vp.height];M.campo.value=campo;M.tang.value=[l,b,r-l,t-b];M.visor.value=V;
  M.parte.value=parte.flat();M.borde.value=borde.flat();M.px.value=[1/dianas[0].width,1/dianas[0].height];
  M.grade.value=estado.grade;M.velo.value=viaje.velo**2;
  marco.viewport.set(vp.x,vp.y,vp.width,vp.height);
  dibuja(monta,marco);
  const pv=por(P,vista.transform.inverse.matrix);for(const o of piezas)o.material.uniforms.pv.value=pv;
  dibuja(ui,marco);
 }
 const por=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
 const base=(x,y,o)=>{const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];return new Float32Array([...x,0,...y,0,...z,0,...o,1])};
 function utiles(frame){
  piezas.forEach(o=>o.visible=false);
  if(panel.abierto){piezas[0].visible=true;piezas[0].material.uniforms.modelo.value=panel.modelo}
  let i=0,encima=null;
  for(const s of sesion.inputSources){
   if(i>1)break;const r=rayo(s,frame);if(!r)continue;
   const apunta=viaje.apunta===s,{m,o,d}=r,k=.055,A=piezas[1+i],B=piezas[3+i],C=piezas[5+i];i++;
   C.visible=!s.hand;C.material.uniforms.modelo.value=base([m[0]*k,m[1]*k,m[2]*k],[m[4]*k,m[5]*k,m[6]*k],o);
   C.material.uniforms.brillo.value=.55+.4*(estado?.music[1]||0);
   if(r.panel)encima=r.panel;
   if(!(r.panel||apunta&&r.suelo))continue;
   const a=[cabeza.x-o[0],cabeza.y-o[1],cabeza.z-o[2]];let y=[d[1]*a[2]-d[2]*a[1],d[2]*a[0]-d[0]*a[2],d[0]*a[1]-d[1]*a[0]];
   const n=.009/Math.max(1e-4,Math.hypot(...y)),L=r.largo;y=y.map(v=>v*n);
   A.visible=true;A.material.uniforms.modelo.value=base(d.map(v=>v*L),y,o.map((v,j)=>v+d[j]*L*.5));
   B.visible=true;
   if(r.panel){const M=panel.modelo,e=.022;B.material.uniforms.modelo.value=base([0,1,2].map(j=>M[j]/panel.ancho*e),[0,1,2].map(j=>M[4+j]/panel.alto*e),o.map((v,j)=>v+d[j]*L))}
   else B.material.uniforms.modelo.value=base([.75,0,0],[0,0,-.75],[r.suelo[0],r.suelo[1]+.01,r.suelo[2]]);
  }
  panel.senalar(encima);
 }
 let fallos=0;
 function cuadro(t,frame){
  const s=frame.session;if(s!==sesion)return;s.requestAnimationFrame(cuadro);
  if(gl.isContextLost()||!viaje.capa)return;
  const pose=frame.getViewerPose(espacio);if(!pose)return;
  const paso=viaje.ultimo?t-viaje.ultimo:0,dt=Math.min(.05,paso/1000);viaje.ultimo=t;
  try{
   const m=pose.transform.matrix;Object.assign(cabeza,{x:m[12],y:m[13],z:m[14],yaw:mirando(m)});
   if(viaje.empezar){
    viaje.empezar=false;const k=api.postura();k?colocar(k[0],k[2],k[3]):colocar(...LUGARES[viaje.lugar=0]);
    api.entrar();panel.abrir(14);
   }
   mandos(dt);viaje.velo=Math.max(0,viaje.velo-dt*4.2);
   crono.leer();if(paso)regular(t,paso);
   estado=api.estado(audio.currentTime)||estado;if(!estado)return;
   panel.dibujar(t);utiles(frame);
   or.poner(estado);crono.abrir();
   for(const v of pose.views){const vp=viaje.capa.getViewport(v);if(vp)ojo(v,vp)}
   crono.cerrar();fallos=0;
  }catch(e){
   crono.cerrar();console.error(e);if(++fallos>4)s.end().catch(()=>{});
  }finally{renderer.setRenderTarget(null)}
 }

 /* ----- panel dentro de la sala ----- */
 const panel={lienzo:Object.assign(document.createElement('canvas'),{width:1200,height:760}),abierto:false,sucio:true,hasta:0,encima:-1,segundo:-1,ancho:1.08,alto:.684,modelo:new Float32Array(16),botones:[],
  abrir(segundos=0){
   const y=cabeza.yaw,s=Math.sin(y),c=Math.cos(y),f=[s,0,-c],inc=.3,u=[Math.sin(inc)*f[0],Math.cos(inc),Math.sin(inc)*f[2]];
   this.modelo=base([c,0,s].map(v=>v*this.ancho),u.map(v=>v*this.alto),[cabeza.x+f[0]*1.12,cabeza.y-.36,cabeza.z+f[2]*1.12]);
   const n=Math.hypot(this.modelo[8],this.modelo[9],this.modelo[10]);for(let i=8;i<11;i++)this.modelo[i]/=n;
   this.abierto=this.sucio=true;this.hasta=segundos?performance.now()+segundos*1000:0;
  },
  cerrar(){this.abierto=false},
  senalar(p){
   if(p&&this.hasta)this.hasta=performance.now()+6000;
   if(this.hasta&&performance.now()>this.hasta)this.cerrar();
   const n=p?this.botones.findIndex(b=>p[0]>=b.x&&p[0]<=b.x+b.w&&p[1]>=b.y&&p[1]<=b.y+b.h):-1;
   if(n!==this.encima){this.encima=n;this.sucio=true}
  },
  pulsar(x,y){const b=this.botones.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);this.hasta=0;if(b){b.fn((x-b.x)/b.w);this.sucio=true}},
  dibujar(){
   if(!this.abierto)return;
   const seg=Math.floor(audio.currentTime);if(!this.sucio&&seg===this.segundo)return;this.sucio=false;this.segundo=seg;
   const c=this.lienzo.getContext('2d'),W=1200,H=760,obra=api.obra(),oro='#f4d293',claro='#fff2d6',tenue='#a9c4c0',letra=(n,p=500)=>c.font=p+' '+n+'px Manrope,Arial,sans-serif',B=this.botones=[];
   const caja=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
   c.clearRect(0,0,W,H);caja(3,3,W-6,H-6,34);c.fillStyle='#061719f4';c.fill();c.lineWidth=3;c.strokeStyle='#edd09788';c.stroke();
   c.textBaseline='middle';c.textAlign='left';
   const boton=(x,y,w,h,txt,fn,puesto=false,color=oro,alinea='center',resto='')=>{
    const i=B.push({x,y,w,h,fn})-1,sobre=this.encima===i;caja(x,y,w,h,16);c.fillStyle=puesto?color:sobre?'#1c4a49':'#0d2c2f';c.fill();c.lineWidth=2;c.strokeStyle=sobre?claro:color+'66';c.stroke();
    c.fillStyle=puesto?'#0a1c1e':claro;letra(27,600);c.textAlign=alinea;c.fillText(txt,alinea==='left'?x+24:x+w/2,y+h/2+1,w-(resto?130:28));
    if(resto){c.textAlign='right';letra(22);c.fillText(resto,x+w-22,y+h/2+1)}c.textAlign='left'};
   c.fillStyle=oro;c.font='54px "Times New Roman",Georgia,serif';c.fillText('Mil arcos',44,60);
   const min=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0'),dur=obra.duration;
   obras.forEach((o,i)=>boton(40,112+i*78,560,66,o.name,()=>poner(o.id),o===obra,['#f6ce83','#8bdfed','#e59bec','#61e4c4','#8fa4ff'][o.id]||oro,'left',min(o.duration)));
   const x=640,w=520;
   boton(x,112,w,84,audio.paused?'Reproducir':'Pausar',tocarOParar,true);
   const by=226;B.push({x,y:by-22,w,h:52,fn:u=>{api.ir(u*dur)}});
   caja(x,by-3,w,10,5);c.fillStyle='#21474a';c.fill();caja(x,by-3,Math.max(10,w*entre(audio.currentTime/dur,0,1)),10,5);c.fillStyle=oro;c.fill();
   letra(21);c.fillStyle=tenue;c.fillText(min(seg),x,by+31);c.textAlign='right';c.fillText(min(dur),x+w,by+31);c.textAlign='left';
   const suave=q('#suave'),niveles=[['auto','automática'],['0.8','fluida'],['1','alta'],['1.25','muy alta'],['1.5','máxima']],n=Math.max(0,niveles.findIndex(v=>v[0]===nitidez));
   boton(x,280,w,58,'Luces suaves: '+(suave.checked?'sí':'no'),()=>suave.click(),suave.checked);
   boton(x,350,w,58,'Nitidez: '+niveles[n][1]+(nitidez==='auto'?' ('+Math.round(razon*100)+' %)':''),()=>{nitidez=niveles[(n+1)%5][0];selector.value=nitidez;guardar('nitidez',nitidez)});
   boton(x,420,w,58,'Giro: '+(giro==='saltos'?'a saltos':'continuo'),()=>{giro=giro==='saltos'?'continuo':'saltos';guardar('giro',giro)});
   boton(40,516,274,64,'Otro lugar',siguienteLugar);boton(326,516,274,64,'Al suelo',()=>{viaje.alza=0;viaje.velo=.6});
   boton(x,516,254,64,'Cerrar panel',()=>this.cerrar());boton(x+266,516,254,64,'Salir',()=>sesion?.end());
   c.fillStyle=claro;letra(24);
   c.fillText('Palanca izquierda: andar · Agarre: correr · Palanca derecha: girar, subir y bajar',44,628,W-88);
   c.fillStyle=tenue;c.fillText('Gatillo: apuntar al suelo y saltar allí · A o X: pausa · B o Y: este panel',44,672,W-88);
   c.fillText('Con las manos: pellizca para saltar y pellizca dos veces para abrir el panel',44,714,W-88);
   mapa.needsUpdate=true;
  }};
 pintarBotones();if(soporte)alistar().catch(console.error);else primera.then(()=>{if(soporte)revisar()});
}
