{
const $=s=>document.querySelector(s), root=document.documentElement;
const calmo=matchMedia('(prefers-reduced-motion: reduce)');
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const suave=t=>{t=lim(t);return t*t*t*(t*(t*6-15)+10)};
const V={add:(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
  uni:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix:(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);

/* ---------- planeta do visitante ---------- */
const form=$('#form'), nome=$('#nome'), enviar=$('#enviar'), erro=$('#erro');
const seu={s:[.5,3,1,10],A:[],B:[],C:[],luas:[],pulso:0,nome:''};
let refazAnel=()=>{};
function semente(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.codePointAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function lerForm(){
  const n=nome.value.trim(), cor=form.querySelector('[name=cor]:checked'), mods=[...form.querySelectorAll('[name=mod]:checked')].map(e=>e.value);
  const r=semente((n||'Seu negócio').toLocaleLowerCase('pt-BR')), C=hex(cor.dataset.hex), k=r();
  seu.s=[r(),2+r()*2.6,.5+r()*2.2,r()*60]; const t=(r()-.5)*.5;
  const vizinho=[C[0]*(1-t)+C[1]*t,C[1]*(1-t)+C[2]*t,C[2]*(1-t)+C[0]*t].map(x=>lim(x));
  seu.C=C; seu.B=vizinho.map(x=>x*(.45+k*.4)); seu.A=C.map((x,i)=>x*.1+[.012,.03,.028][i]);
  seu.luas=[...form.querySelectorAll('[name=mod]')].map((e,i)=>({on:e.checked,i}));
  if(n!==seu.nome||!lerForm.ok){seu.nome=n;seu.pulso=lerForm.ok?1:0;refazAnel(n||'Seu negócio');lerForm.ok=1}
  const msg=`Olá! Montei meu planeta no site da WebCash.\nNegócio: ${n||'(a definir)'}\nCor: ${cor.value}\nO sistema precisa ter: ${mods.join(', ')||'quero ajuda para decidir'}`;
  enviar.href='https://wa.me/5511958431653?text='+encodeURIComponent(msg);
  $('#resumo').textContent=n?`Planeta ${n}, ${mods.length?mods.length+(mods.length>1?' luas':' lua'):'sem luas'}. A mensagem já vai pronta, é só enviar.`:'A mensagem já vai pronta com as suas escolhas.';
  if(n){erro.textContent='';nome.removeAttribute('aria-invalid')}
  try{localStorage.setItem('wc-planeta',JSON.stringify({n:nome.value,c:cor.id,m:[...form.querySelectorAll('[name=mod]:checked')].map(e=>e.id)}))}catch{}
}
try{const g=JSON.parse(localStorage.getItem('wc-planeta'));if(g){nome.value=g.n||'';const c=document.getElementById(g.c);if(c)c.checked=true;form.querySelectorAll('[name=mod]').forEach(e=>e.checked=g.m.includes(e.id))}}catch{}
form.addEventListener('input',lerForm);
form.addEventListener('submit',e=>{e.preventDefault();enviar.click()});
enviar.addEventListener('click',e=>{if(!nome.value.trim()){e.preventDefault();erro.textContent='Digite o nome do negócio para batizar o planeta.';nome.setAttribute('aria-invalid','true');nome.focus()}});

/* ---------- WebGL ---------- */
const cv=$('#ceu'); let gl=null, U={}, prog=null;
const semGL=()=>{root.classList.add('nogl');lerForm()};
try{gl=location.hash==='#sem-webgl'?null:cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'high-performance'})}catch{}
function preparar(){
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
  prog=gl.createProgram();const a=sh(gl.VERTEX_SHADER,WC_VERT),b=sh(gl.FRAGMENT_SHADER,WC_FRAG);
  gl.attachShader(prog,a);gl.attachShader(prog,b);gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){console.error(gl.getShaderInfoLog(b)||gl.getProgramInfoLog(prog));return false}
  gl.useProgram(prog);gl.bindVertexArray(gl.createVertexArray());U={};
  for(const n of ['uR','uT','uM','uF','uSh','uS','uA','uB','uC','uO','uW','uTA','uL','uFl','uRay','uOrb','uOr','uU','uRing','uFill','uTx','uNm'])U[n]=gl.getUniformLocation(prog,n);
  gl.uniform1i(U.uTx,0);gl.uniform1i(U.uNm,1);return true;
}
const texturas=[];
function textura(un,c,mip,rep){
  gl.activeTexture(gl.TEXTURE0+un);if(!texturas[un])texturas[un]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texturas[un]);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(mip)gl.generateMipmap(gl.TEXTURE_2D);
}
const MARG=1.12; let TA=.2;
function letreiro(){
  const w=WC_WORD, c=document.createElement('canvas'), W=2048, k=W/(w.w*MARG);
  c.width=W;c.height=Math.ceil(w.cap*k*1.9);TA=c.height/c.width;const x=c.getContext('2d');
  x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.translate((W-w.w*k)/2,(c.height+w.cap*k)/2);x.scale(k,k);x.fillStyle='#fff';x.fill(new Path2D(w.d));textura(0,c,true);
}
function anel(t){
  const c=document.createElement('canvas');c.width=2048;c.height=128;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,2048,128);
  x.font='800 84px Anybody, sans-serif';x.fillStyle='#fff';x.textBaseline='middle';const s=t.toLocaleUpperCase('pt-BR'), l=x.measureText(s).width+90, n=Math.max(1,Math.round(2048/l)), k=2048/(n*l);
  x.scale(k,1);for(let i=0;i<n;i++){x.fillText(s,i*l+45,68);x.beginPath();x.arc(i*l,64,9,0,7);x.fill()}textura(1,c,false,true);
}

/* ---------- sistema: planetas e paradas da câmera ---------- */
const P=[['webgym','WebGym',1.5,16,'#04101f','#12395c','#20b8ff'],['david-barber','David Barber, gestão',1.7,20,'#c31f2c','#1c46b8','#b9d2ff'],['promoforia','Promoforia',1.7,24,'#2b0c03','#0d0504','#ff6a12'],
 ['david-barber-site','David Barber, site',1.4,28,'#3a1a05','#c97a16','#ffc65a'],['webnote','WebNote',1.6,32,'#efe0c4','#39526b','#ffd9a0'],['dpazz','D’pazz Imports',1.9,36,'#04263c','#b98a3e','#ff4438']]
 .map(([id,n,R,r,A,B,C],i)=>{const a=.5+i*1.12;return{id,n,R,r,A:hex(A),B:hex(B),C:hex(C),p:[Math.cos(a)*r,0,Math.sin(a)*r]}});
const aS=.5+6*1.12, MEU={R:1.6,r:42,p:[Math.cos(aS)*42,0,Math.sin(aS)*42]};
let W=1,H=1,asp=1,ret=false,paradas=[];
function montar(){
  const F=1.75;
  const perto=(pl,i,lado,extra=1)=>{const u=V.uni(pl.p), v=[-u[2],0,u[0]], d=pl.R*(ret?F/(.62*Math.min(asp,.62)+.02):F/.66)*extra;
    const dir=V.uni([v[0]*.86-u[0]*.42,.2,v[2]*.86-u[2]*.42]);
    return{c:V.add(pl.p,dir,d),f:dir.map(x=>-x),s:ret?[0,.5]:[lado*asp*.47,0],F,w:.12}};
  paradas=[{c:[0,0,60],f:[0,0,-1],s:[0,ret?.36:.34],F,w:ret?.88:.8},
    ret?{c:[0,128,84],f:V.uni([0,-128,-84]),s:[0,.3],F,w:.27}:{c:[0,46,62],f:V.uni([0,-46,-62]),s:[0,.2],F,w:.17},
    ...P.map((p,i)=>perto(p,i,i%2?-1:1)), perto(MEU,6,1,ret?1.62:1.62)];
}
const secs=[...document.querySelectorAll('.stop')]; let ancoras=[], fimViagem=1e9;
function medir(){
  W=innerWidth;H=cv.clientHeight||innerHeight;asp=W/H;ret=W<=820;montar();
  ancoras=secs.map(s=>{const r=s.getBoundingClientRect();return r.top+scrollY+Math.max(0,(r.height-innerHeight)*(ret?.35:0))});
  fimViagem=$('#solo').getBoundingClientRect().top+scrollY; dimensionar();
}
let esc=Math.min(devicePixelRatio||1,ret?1.5:1.5);
function dimensionar(){if(!gl)return;const w=Math.round(W*esc),h=Math.round(H*esc);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function progresso(){
  const y=scrollY;let i=0;while(i<ancoras.length-1&&y>=ancoras[i+1])i++;
  if(i>=ancoras.length-1)return ancoras.length-1;
  return i+suave((lim((y-ancoras[i])/(ancoras[i+1]-ancoras[i]))-.12)/.76);
}

const rot=P.map(p=>{const a=document.createElement('a');a.href='#'+p.id;a.tabIndex=-1;a.textContent=p.n;$('#rotulos').append(a);return a});
const S=new Float32Array(56),cA=new Float32Array(24),cB=new Float32Array(24),cC=new Float32Array(24);
cA.set(hex('#010a06'));cB.set(hex('#04170c'));cC.set([.16,1,.2]);
P.forEach((p,i)=>{cA.set(p.A,3*i+3);cB.set(p.B,3*i+3);cC.set(p.C,3*i+3)});

let teste=null; // só para validar a abertura quadro a quadro
let p=0,vel=0,t0=0,T=8,ult=0,mx=0,my=0,ax=0,ay=0,lento=0,rapido=0,vivo=false,medindo=0;
const tr=[];
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2},{passive:true});

function quadro(agora){
  vivo=false;
  if(document.hidden||scrollY>fimViagem+20){ult=0;return}
  const dt=ult?Math.min(.05,(agora-ult)/1000):.016, bruto=ult?agora-ult:16;ult=agora;
  if(!t0)t0=agora;
  const parado=calmo.matches, alvo=progresso();
  if(parado){p=Math.round(alvo);vel=0}else{const a=p;p+=(alvo-p)*(1-Math.exp(-dt*7));vel=mix(vel,Math.abs(p-a)/dt,.12);T+=dt}
  const abre=parado?1:teste??lim((agora-t0)/4200), I=1-Math.pow(1-lim((abre-.04)/.96),3);
  if(!parado&&T>12){ // resolução adaptativa, só depois da abertura
    if(bruto>24)lento++;else if(bruto<18)rapido++;
    if(++medindo>=45){if(lento>25&&esc>.5){esc=Math.max(.5,esc*.82);dimensionar()}medindo=lento=rapido=0}
  }
  ax+=(mx-ax)*.05;ay+=(my-ay)*.05;
  const i=Math.min(Math.floor(p),paradas.length-2), t=p-i, a=paradas[i], b=paradas[i+1];
  const arco=Math.sin(Math.PI*t)*(i>=2?3.2:0);
  let c=V.mix(a.c,b.c,t);c=V.add(c,[0,arco,0]);
  let f=V.uni(V.add(V.mix(a.f,b.f,t),[0,-arco*.05,0]));
  const dr=parado?0:1; f=V.uni(V.add(f,[ax*.012*dr,ay*.012*dr,0]));
  const dx=V.uni(V.cross(f,[0,1,0])), up=V.cross(dx,f), F=mix(a.F,b.F,t)*(1-Math.min(.22,vel*.1)), s=V.mix(a.s,b.s,t);
  const rel=q=>V.add(q,c,-1), proj=q=>{const r=rel(q),z=V.dot(r,f);return[V.dot(r,dx)/z*F+s[0],V.dot(r,up)/z*F+s[1],z]};

  S.fill(0);
  // planeta do horizonte: preso à câmera, desce na abertura e quando a viagem começa
  if(p<.75){const el=(-61.9+(ret?-1:-4.4)+(1-I)*17-p*58)*Math.PI/180,d=14,off=Math.atan((s[1]-.34)/F);
    const e=el-off, v=V.add(f.map(x=>x*Math.cos(e)*d),up,Math.sin(e)*d);S.set([...v,12.05],0)}
  const vis=lim(1-Math.abs(p-1)*1.4); // na visão geral os planetas crescem para serem legíveis
  P.forEach((q,k)=>{const longe=Math.abs(p-(k+2));const R=q.R*(1+vis*(ret?2:1.2))*lim((p-.12)*3);if(longe<2.2||p<2.4)S.set([...rel(q.p),R],4*k+4)});
  seu.pulso*=parado?0:Math.exp(-dt*3.2);
  const ch=lim((p-7.1)*1.5);
  if(p>7.05){const R=MEU.R*(1-.55*seu.pulso)*ch;S.set([...rel(MEU.p),R],28);
    seu.luas.forEach(l=>{if(!l.on)return;const an=T*(.34-.028*l.i)+l.i*2.4,rr=MEU.R*(1.9+.07*l.i),inc=.5*Math.sin(l.i*2.2);
      const q=[Math.cos(an)*rr,Math.sin(an)*rr*inc,Math.sin(an)*rr];S.set([...rel(V.add(MEU.p,q)),MEU.R*(.105+.02*(l.i%3))*ch],32+4*l.i)})}
  cA.set(seu.A,21);cB.set(seu.B,21);cC.set(seu.C,21);

  const e=proj([0,0,0]), lw=Math.exp(mix(Math.log(a.w),Math.log(b.w),t))*asp*MARG;
  const vai=parado?0:Math.sin(T*.35)*.35;
  const L=[e[0]+(ax*.75+vai)*asp*.6, e[1]+(-.12+ay*.3-(p<1?.1:0))];
  const chama=mix(0,1,suave(abre*1.7))+Math.exp(-Math.pow((abre-.52)*7,2))*.9*(parado?0:1);
  gl.viewport(0,0,cv.width,cv.height);
  gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform1f(U.uT,T);gl.uniformMatrix3fv(U.uM,false,[...dx,...up,...f]);gl.uniform1f(U.uF,F);gl.uniform2f(U.uSh,s[0],s[1]);
  gl.uniform4fv(U.uS,S);gl.uniform3fv(U.uA,cA);gl.uniform3fv(U.uB,cB);gl.uniform3fv(U.uC,cC);gl.uniform3fv(U.uO,rel([0,0,0]));
  gl.uniform4f(U.uW,e[0],e[1],lw,e[2]>0?1:0);gl.uniform1f(U.uTA,TA);gl.uniform2f(U.uL,L[0],L[1]);gl.uniform1f(U.uFl,chama);gl.uniform1f(U.uRay,e[2]>0?lim(1.25-p*.95,.0,1):0);
  gl.uniform1f(U.uFill,vis);gl.uniform1f(U.uOrb,lim((p-.35)*2)*.55);gl.uniform1fv(U.uOr,[...P.map(q=>q.r),MEU.r]);gl.uniform4fv(U.uU,seu.s);gl.uniform1f(U.uRing,ch*(1-seu.pulso));
  gl.drawArrays(gl.TRIANGLES,0,3);

  root.classList.toggle('viajando',p>.45);
  const vr=lim(1-Math.abs(p-1)*4);
  rot.forEach((r,k)=>{r.style.visibility=vr>.05?'visible':'hidden';if(vr>.05){const q=proj(P[k].p),R=P[k].R*(ret?3:2.2)/q[2]*F;
    r.style.opacity=vr;r.style.transform=`translate(${lim((q[0]/asp*.5+.5)*W,ret?62:80,W-(ret?62:80))}px,${(.5-(q[1]-R)*.5)*H}px) translate(-50%,2px)`}});
  if(!parado||Math.abs(alvo-p)>.6)pedir();
}
function pedir(){if(!vivo&&gl){vivo=true;requestAnimationFrame(quadro)}}

if(gl&&preparar()){
  refazAnel=t=>{anel(t);pedir()};
  letreiro();medir();lerForm();
  document.fonts?.load('800 40px Anybody').then(()=>{refazAnel(seu.nome||'Seu negócio');medir()});
  for(const e of ['scroll','visibilitychange'])(e==='scroll'?window:document).addEventListener(e,pedir,{passive:true});
  form.addEventListener('input',pedir);calmo.addEventListener('change',pedir);
  let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{medir();pedir()},120)});
  new ResizeObserver(()=>{medir();pedir()}).observe(document.body);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vivo=true});
  cv.addEventListener('webglcontextrestored',()=>{texturas.length=0;if(preparar()){letreiro();anel(seu.nome||'Seu negócio');vivo=false;pedir()}else semGL()});
  p=progresso();pedir();
}else{gl=null;semGL()}
window.__wc={set abre(v){teste=v;pedir()},get p(){return p},get esc(){return esc},set esc(v){esc=v;dimensionar()}};
}
