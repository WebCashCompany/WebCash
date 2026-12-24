import { WC_VERT, WC_FRAG } from './planetas.glsl.js';
import { WC_ATORES } from './atores.glsl.js';
import { WC_SOM as Som } from './som.js';
import { WC_WORD } from './marca.js';

window.WC_OK=true;
// links do site antigo continuam valendo
const antigos={'webgym-ai':'webgym','david-barber':'david-barber',promoforia:'promoforia','ecommerce-minimal':'david-barber-site','blog-personal':'webnote','services-consultancy':'dpazz'};
const pedido=antigos[new URLSearchParams(location.search).get('template')]||{'#sistemas':'projetos','#recursos':'planos','#precos':'planos'}[location.hash];
if(pedido){document.documentElement.classList.remove('em-cena');history.replaceState(null,'','/#'+pedido);document.getElementById(pedido).scrollIntoView({behavior:'instant'})}
const $=s=>document.querySelector(s), root=document.documentElement;
const calmo=matchMedia('(prefers-reduced-motion: reduce)');
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const suave=t=>{t=lim(t);return t*t*t*(t*(t*6-15)+10)}, entre=(x,a,b)=>suave((x-a)/(b-a));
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
const cv=$('#ceu'), ca=$('#atores'); let gl=null, ga=null, U={}, A={};
const semGL=()=>{root.classList.add('nogl');root.classList.remove('em-cena');lerForm()};
const ctx=c=>{try{return c.getContext('webgl2',{antialias:false,alpha:c===ca,premultipliedAlpha:true,depth:false,powerPreference:'high-performance'})}catch{return null}};
if(location.hash!=='#sem-webgl'){gl=ctx(cv);ga=gl&&ctx(ca)}
function programa(g,frag,nomes){
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x};
  const pr=g.createProgram(),a=sh(g.VERTEX_SHADER,WC_VERT),b=sh(g.FRAGMENT_SHADER,frag);
  g.attachShader(pr,a);g.attachShader(pr,b);g.linkProgram(pr);
  if(!g.getProgramParameter(pr,g.LINK_STATUS)){if(!g.isContextLost())console.error(g.getShaderInfoLog(b)||g.getProgramInfoLog(pr));return null}
  g.useProgram(pr);g.bindVertexArray(g.createVertexArray());const u={};for(const n of nomes.split(' '))u[n]=g.getUniformLocation(pr,n);return u;
}
function preparar(){
  U=programa(gl,WC_FRAG,'uR uT uM uF uSh uS uA uB uC uO uW uTA uL uFl uRay uOrb uOr uU uRing uFill uG uWarp uTp uImp uCo uCi uTx uNm');
  if(!U)return false;gl.uniform1i(U.uTx,0);gl.uniform1i(U.uNm,1);return true;
}
function prepararAtores(){
  if(!ga)return false;A=programa(ga,WC_ATORES,'uV uQ uT uMd uCab uOl uCo uMao uEx uGl uGi');
  if(!A){ga=null;return false}ga.enable(ga.SCISSOR_TEST);ga.enable(ga.BLEND);ga.blendFunc(ga.ONE,ga.ONE_MINUS_SRC_ALPHA);return true;
}
const texturas=[];
function textura(un,c,mip,rep){
  gl.activeTexture(gl.TEXTURE0+un);if(!texturas[un])texturas[un]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texturas[un]);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(mip)gl.generateMipmap(gl.TEXTURE_2D);
}
const MARG=1.12, CAPH=WC_WORD.cap/WC_WORD.w; let TA=.2;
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
// k = material no shader; a ordem aqui é a ordem da viagem
const P=[['bookweb','BookWeb',1.75,8,'#ffd9b4','#8f2418','#ff8f6b'],['nossa-casa','Nossa Casa',1.65,9,'#5f7a5c','#a35c3c','#ffc878'],['webgym','WebGym',1.55,1,'#04101f','#12395c','#20b8ff'],
 ['david-barber','David Barber, gestão',1.7,2,'#c31f2c','#1c46b8','#b9d2ff'],['promoforia','Promoforia',1.7,3,'#2b0c03','#0d0504','#ff6a12'],['david-barber-site','David Barber, site',1.45,4,'#3a1a05','#c97a16','#ffc65a'],
 ['webnote','WebNote',1.6,5,'#efe0c4','#39526b','#ffd9a0'],['dpazz','D’pazz Imports',1.85,6,'#04263c','#b98a3e','#ff4438']]
 .map(([id,n,R,k,A,B,C],i)=>({id,n,R,k,A:hex(A),B:hex(B),C:hex(C),a0:.5+i*.785,fi:0,r:30,p:[0,0,0]}));
const N=P.length, CRIA=N+1, FIM=N+2, MEU={R:1.6,r:54,p:[0,0,0]}, F=1.75;
let W=1,H=1,asp=1,ret=false,paradas=[],DH=64;
function paradaDe(pl,lado,extra=1){
  const u=V.uni(pl.p), v=[-u[2],0,u[0]], d=pl.R*(ret?F/(.62*Math.min(asp,.62)+.02):F/.64)*extra, dir=V.uni([v[0]*.86-u[0]*.42,.2,v[2]*.86-u[2]*.42]);
  return{c:V.add(pl.p,dir,d),f:dir.map(x=>-x),s:ret?[0,.47]:[lado*asp*.45,.06],w:.12};
}
function montar(){
  P.forEach((p,i)=>p.r=ret?16+i*1.5:30+i*2.5);
  const am=.5+N*.785;MEU.p=[Math.cos(am)*MEU.r,0,Math.sin(am)*MEU.r];
  const e=ret?.52:.27;DH=ret?74:66;
  paradas[0]={c:[0,Math.sin(e)*DH,Math.cos(e)*DH],f:[0,-Math.sin(e),-Math.cos(e)],s:[0,ret?.4:.43],w:ret?.8:.38};
  paradas[CRIA]=paradaDe(MEU,1,ret?1.62:1.62);
  paradas[FIM]={c:[30,64,150],f:V.uni([60,-6,150]),s:[0,0],w:ret?.3:.12};
}
const secP=$('#projetos'),secC=$('#seu-planeta'),solo=$('#solo'),arts=[...document.querySelectorAll('article')],rail=[...document.querySelectorAll('.rota a')];
let anc=[];
function medir(){
  W=innerWidth;H=cv.clientHeight||innerHeight;asp=W/H;ret=W<=820;montar();
  const topo=e=>e.getBoundingClientRect().top+scrollY, a=topo(secP), passo=(secP.offsetHeight-innerHeight)/(N-1);
  anc=[0,...P.map((_,i)=>a+i*passo),topo(secC)+Math.max(0,(secC.offsetHeight-innerHeight)*(ret?.35:0)),topo(solo)];dimensionar();
}
let esc=Math.min(devicePixelRatio||1,1.5);
function dimensionar(){
  if(!gl)return;for(const [c,k] of [[cv,esc],[ca,Math.min(esc,1.5)]]){const w=Math.round(W*k),h=Math.round(H*k);if(c.width!==w||c.height!==h){c.width=w;c.height=h}}
}
function progresso(){
  const y=scrollY;let i=0;while(i<anc.length-1&&y>=anc[i+1])i++;if(i>=anc.length-1)return FIM;
  const t=lim((y-anc[i])/(anc[i+1]-anc[i])), v=i>0&&i<N?.2:.12;return i+suave((t-v)/(1-2*v));
}
function irPara(i){scrollTo({top:anc[i]+1,behavior:calmo.matches?'auto':'smooth'})}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||root.classList.contains('nogl'))return;const i=P.findIndex(p=>'#'+p.id===a.hash);if(i>=0){e.preventDefault();irPara(i+1);history.replaceState(null,'',a.hash)}});

const rot=P.map(p=>{const a=document.createElement('a');a.href='#'+p.id;a.tabIndex=-1;a.textContent=p.n;$('#rotulos').append(a);return a});
const S=new Float32Array(64),cA=new Float32Array(30),cB=new Float32Array(30),cC=new Float32Array(30);
cA.set(hex('#02060a'));cB.set(hex('#0a121b'));cC.set([1,.6,.25]);
P.forEach(p=>{cA.set(p.A,3*p.k);cB.set(p.B,3*p.k);cC.set(p.C,3*p.k)});

let teste=null; // validação: congela a abertura em um instante
let p=0,vel=0,T=8,ult=0,mx=0,my=0,ax=0,ay=0,vivo=false,ativo=-1,lento=0,medindo=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2},{passive:true});

/* ---------- abertura ---------- */
const IMP=9.7, FIMC=12.2, falas=[[.9,2.7,'Mais um setor vazio…'],[3.3,4.5,'Espera. O que é aquilo?'],[4.6,5.9,'Achei. É a WebCash!'],[6,7.1,'É pra lá que a gente vai.'],[7.35,9.4,'Torpedo ligado. Segura!']];
const sons=[[2.9,'sinal'],[3.3,'fala'],[4.6,'fala'],[6,'fala'],[7.32,'botao'],[7.6,'dobra'],[IMP,'impacto']];
let cena=-1, somN=0, falaI=-2;
const elC=$('#cena'),elF=$('#fala'),elM=$('.mira'),elCasco=$('.casco'),elPainel=$('.painel'),cmd=$('#cmd'),btSom=$('#som');
const GLIFOS='ΔΨΞΛΩΣΦЖЧШѦҖ⌖⍜⍝⎔⏃⏚⌰⟟⋔';
function comecar(foco){
  if(calmo.matches||!ga||!gl)return acabar();
  scrollTo({top:0,behavior:'instant'});p=0;root.classList.add('em-cena');elC.hidden=cmd.hidden=false;elC.className='';cena=0;somN=0;falaI=-2;atores.length=0;lento=medindo=0;Som?.inicio();if(foco)$('#pula').focus({preventScroll:true});pedir();
}
function acabar(){
  const f=root.classList.contains('em-cena');cena=-1;elC.hidden=cmd.hidden=true;root.classList.remove('em-cena');Som?.fim();proxEsp=T+3.2;proxOvni=T+9;proxNave=T+1.5;proxCom=T+.6;
  try{sessionStorage.setItem('wc-abertura','1')}catch{}if(f&&document.activeElement===document.body)$('main').focus?.({preventScroll:true});
}
function pular(){if(cena>=0&&cena<IMP-.12){cena=IMP-.12;somN=sons.length-1}}
$('#pula').addEventListener('click',pular);
btSom.addEventListener('click',()=>{const v=Som.alternar();btSom.setAttribute('aria-pressed',v);btSom.textContent=v?'Desligar som':'Ligar som'});
$('#rever').addEventListener('click',()=>comecar(true));
for(const e of ['wheel','touchmove'])addEventListener(e,()=>{if(cena>1.2)pular()},{passive:true});
addEventListener('keydown',e=>{if(cena>=0&&e.key==='Escape')pular()});
function dirigir(t,L){ // HUD, legenda e casco em função do instante t
  while(somN<sons.length&&t>=sons[somN][0]){if(t-sons[somN][0]<.5)Som?.toca(sons[somN][1]);somN++}
  const fi=falas.findIndex(f=>t>=f[0]&&t<f[1]), f=falas[fi];
  if(fi!==falaI){falaI=fi;if(f)elF.lastElementChild.textContent=f[2]}
  elF.style.opacity=f?Math.min(entre(t,f[0],f[0]+.12),1-entre(t,f[1]-.2,f[1])):0;
  if(f){const n=(t-f[0]-.12)*34;elF.children[1].textContent=[...f[2]].map((c,i)=>i<n-7||c===' '?c:i<n+5?GLIFOS[(i*7+(t*24|0))%GLIFOS.length]:'').join('')}
  elC.classList.toggle('achou',t>2.9);elC.classList.toggle('fogo',t>7.32);
  const m=entre(t,2.95,3.6), sai=1-entre(t,7.6,8);elM.style.opacity=m*sai;
  elM.style.transform=`translate(${(L[0]/asp*.5+.5)*W}px,${(.5-L[1]*.5)*H}px) translate(-50%,-50%) scale(${mix(3.4,1,m)}) rotate(${mix(24,0,m)}deg)`;
  const tr=entre(t,7.3,7.9)*(1-entre(t,IMP-.1,IMP)), sx=Math.sin(t*71)*tr*9+Math.sin(t*2.1)*3, sy=Math.cos(t*83)*tr*8+Math.sin(t*1.7)*3, z=entre(t,IMP-.25,IMP+.35);
  elCasco.style.transform=`translate(${sx}px,${sy}px) scale(${1+tr*.03+z*2.4})`;elPainel.style.transform=`translate(${sx*.6}px,${sy*.8+z*300}px)`;
  elC.style.opacity=entre(t,0,.9)*(1-entre(t,IMP,IMP+.35));
  $('#dist').textContent=Math.max(0,Math.round(420*(1-entre(t,7.6,IMP)))).toLocaleString('pt-BR');$('#vel').textContent=(t<7.5?.2:mix(.2,99.9,entre(t,7.5,IMP))).toFixed(1).replace('.',',');
}

/* ---------- atores: piloto, espião, OVNI, nave, cometas ---------- */
const atores=[], cometas=[null,null];let proxEsp=1e9,proxOvni=1e9,proxNave=1e9,proxCom=9;
const al=(a,b)=>a+Math.random()*(b-a);
function piloto(t){
  const ch=[[0,.55,.12,0],[1.3,1.0,.1,.05],[2.2,.35,.16,-.05],[2.95,.4,.12,-.03],[3.35,1.05,-.08,.06],[4.4,1.12,-.1,.08],[4.85,-.04,.02,-.1],[5.8,-.06,.04,.12],[6.25,1.0,-.06,.05],[6.9,.7,.25,.02],[7.35,.6,.34,-.03],[7.9,1.0,-.06,.03],[10,1.05,-.1,.05]];
  const br=[[0,[-1.35,-2.95,.45],[-1.05,-3.35,1.2]],[4.9,[-1.35,-2.95,.45],[-1.05,-3.35,1.2]],[5.75,[-1.5,-2.0,.62],[-2.2,-1.3,.75]],[6.75,[-1.5,-1.98,.62],[-2.24,-1.26,.75]],[7.12,[-1.5,-1.75,.7],[-1.9,-1.55,1.05]],[7.32,[-1.42,-2.45,.7],[-1.9,-2.72,.86]],[8,[-1.42,-2.45,.7],[-1.9,-2.72,.86]],[8.5,[-1.35,-2.9,.5],[-1.2,-3.2,1.2]],[12,[-1.35,-2.9,.5],[-1.2,-3.2,1.2]]];
  const seg=l=>{let i=0;while(i<l.length-2&&t>=l[i+1][0])i++;return[l[i],l[i+1],suave((t-l[i][0])/(l[i+1][0]-l[i][0]))]};
  const [a,b,k]=seg(ch),[c,d,j]=seg(br), pisca=Math.max(0,1-Math.abs(((t+1.1)%2.7)-.1)/.09), arr=entre(t,3.3,3.5)*(1-entre(t,6.2,6.8))*.9+entre(t,7.7,8.2);
  const cab=[1,2,3].map(i=>mix(a[i],b[i],k));cab[1]+=Math.sin(t*1.9)*.02;
  return{cab,ol:[mix(-.55,0,entre(t,4.5,4.8)*(1-entre(t,5.9,6.2))),.05-entre(t,6.7,7)*(1-entre(t,7.4,7.7))*.5,pisca,arr],co:V.mix(c[1],d[1],j),mao:V.mix(c[2],d[2],j),
    ex:[entre(t,5.2,5.6)*(1-entre(t,6.8,7.05)),entre(t,7.24,7.32),entre(t,7.5,7.8)*(.75+.25*Math.sin(t*47)),entre(t,4.7,5)*(1-entre(t,6.3,6.8))+entre(t,7.35,7.5)*.8]};
}
function desenha(a){
  const k=ca.width/W,[x,y,w,h]=[a.x*k,(H-a.y-a.h)*k,a.w*k,a.h*k];ga.viewport(0,0,ca.width,ca.height);ga.scissor(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
  ga.uniform4f(A.uV,x,y,w,h);ga.uniform3f(A.uQ,...a.q);ga.uniform1f(A.uT,T);ga.uniform1i(A.uMd,a.md);ga.uniform3f(A.uCab,...(a.cab||[0,0,0]));ga.uniform4f(A.uOl,...(a.ol||[0,0,0,0]));
  ga.uniform3f(A.uCo,...(a.co||[0,0,0]));ga.uniform3f(A.uMao,...(a.mao||[0,0,1]));ga.uniform4f(A.uEx,...(a.ex||[0,0,0,0]));ga.uniform2f(A.uGl,...(a.gl||[0,0]));ga.uniform3f(A.uGi,...(a.gi||[0,0,0]));ga.drawArrays(ga.TRIANGLES,0,3);
}
let sujo=false;
function palcoAtores(dt){
  if(!ga)return;const L=[];
  if(cena>=0&&cena<IMP+.4){const t=cena,z=entre(t,IMP-.25,IMP+.35),tr=entre(t,7.3,7.9), al2=ret?Math.min(H*.46,W*1.02):Math.min(H*.9,W*.58), h=al2*(1+z*1.4);
    L.push({md:0,x:(ret?W*.5-h*.46:W*.965-h)+z*W*.3+Math.sin(t*67)*tr*4,y:H*.945-h+z*H*.5+(1-entre(t,0,1.1))*30+Math.cos(t*79)*tr*4,w:h,h,q:[-.78,-.98,2.56],...piloto(t)})}
  else if(cena<0&&!calmo.matches){
    const livre=!form.contains(document.activeElement), cal=vel<.6;
    if(T>proxOvni&&p<FIM-.4){proxOvni=T+al(24,38);const d=Math.random()<.5?1:-1;atores.push({tp:'ovni',t:0,d:8.5,s:d,y:ret?al(.06,.1):p<.5?al(.1,.2):al(.1,.3),z:ret?100:al(200,260)})}
    if(T>proxNave&&p<FIM-.4){proxNave=T+al(13,24);const d=Math.random()<.5?1:-1;atores.push({tp:'nave',t:0,d:al(6,8),s:d,y:al(.1,.4),y2:al(-.16,.12),z:ret?al(90,130):al(130,230)})}
    if(T>proxEsp&&livre&&cal&&(p<.3||p>1.8)&&p<FIM-.6){proxEsp=T+al(26,42);const i=Math.round(p);atores.push({tp:'esp',t:0,d:5.6,s:p<.5?1:(i===CRIA||(i-1)%2===0?1:-1),z:ret?Math.min(210,W*.52):Math.min(430,H*.46),sd:Math.random()*99});Som?.toca('glitch')}
    for(let i=atores.length-1;i>=0;i--){const a=atores[i];if(!a.fixo)a.t+=dt;const u=a.t/a.d;if(u>=1){atores.splice(i,1);continue}
      if(a.tp==='ovni'){const k=u<.38?.27*(1-Math.pow(1-u/.38,3)):u<.72?.27+(u-.38)*.06:.29+Math.pow((u-.72)/.28,3)*1.0, x=a.s>0?k:1-k, w=a.z*1.5,h=a.z*1.5, vx=u<.38?1-u/.38:u>.72?(u-.72)/.28*1.6:0;
        L.push({md:2,x:x*(W+w)-w*1.0+w*0,y:H*a.y+Math.sin(a.t*1.7)*9-(u>.72?Math.pow((u-.72)/.28,3)*H*.3:0),w,h,q:[0,-.75,2.1],gi:[0,a.s*vx*.42+Math.sin(a.t*2)*.05,entre(u,.4,.46)*(1-entre(u,.66,.72))]})}
      if(a.tp==='nave'){const w=a.z*2.1,h=a.z*.8,x=(a.s>0?u:1-u);L.push({md:3,x:x*(W+w)-w,y:H*mix(a.y,a.y+a.y2,suave(u)),w,h,q:[0,.02,1.05],gi:[a.s>0?.42:Math.PI-.42,.34+.12*Math.sin(a.t*.9),0]})}
      if(a.tp==='esp'){const t=a.t,ent=entre(t,.25,.95)*(1-entre(t,a.d-.55,a.d-.15)),z=a.z, x=a.s>0?mix(W-z*.12,W-z*.74,ent):mix(-z*.88,-z*.26,ent), y=ret?H*.13:H*.36;
        const cx=x+z/2,gx=lim(((mx*.5+.5)*W-cx)/(W*.5),-1,1),gy=lim((H*(.5-my*.5)-(y+z*.45))/(H*-.5),-1,1), g=Math.max(1-entre(t,.0,.75),entre(t,a.d-.7,a.d-.3),Math.abs(((t*.61+a.sd)%1.9)-.1)<.09?.75:0), pc=Math.max(0,1-Math.abs(((t+.2)%1.9)-.1)/.09);
        L.push({md:1,x,y,w:z,h:z,q:[0,-.32,1.72],cab:[a.s*.06-gx*.13,-gy*.16-.05,a.s*(.34+.06*Math.sin(t*1.3))],ol:[gx*.4,gy*.4+.08,pc,.55+.45*entre(t,1.1,1.3)*(1-entre(t,2.1,2.5))],ex:[0,0,0,.45+.55*entre(t,2,2.4)],gl:[g,a.sd]})}
    }}
  if(!L.length){if(sujo){ga.scissor(0,0,ca.width,ca.height);ga.clearColor(0,0,0,0);ga.clear(ga.COLOR_BUFFER_BIT);sujo=false}return}
  ga.scissor(0,0,ca.width,ca.height);ga.clearColor(0,0,0,0);ga.clear(ga.COLOR_BUFFER_BIT);sujo=true;L.forEach(desenha);
}
const uCo=new Float32Array(8),uCi=new Float32Array(4);
function cometasPasso(dt){
  uCo.fill(0);if(calmo.matches||cena>=0)return;
  if(T>proxCom){proxCom=T+al(2.6,6.5);const i=cometas.findIndex(c=>!c);if(i>=0){const d=Math.random()<.5?1:-1;cometas[i]={t:0,d:al(1.7,3),x:-d*al(.3,1.25)*asp,y:al(.65,1.15),a:d>0?al(-.75,-.25):Math.PI+al(.25,.75),v:al(.9,1.7),l:al(.35,.9),z:al(.007,.016)}}}
  cometas.forEach((c,i)=>{if(!c)return;c.t+=dt;const u=c.t/c.d;if(u>=1){cometas[i]=null;return}uCo.set([c.x+Math.cos(c.a)*c.v*c.t,c.y+Math.sin(c.a)*c.v*c.t,c.a,Math.min(1,u*6)*Math.min(1,(1-u)*4)],4*i);uCi.set([c.l,c.z],2*i)});
}

/* ---------- quadro ---------- */
const volta=x=>{x=(x+Math.PI)%(2*Math.PI);return x<0?x+Math.PI:x-Math.PI};
function quadro(agora){
  vivo=false;if(document.hidden){ult=0;return}
  const bruto=ult?agora-ult:16, dt=Math.min(.05,bruto/1000);ult=agora;
  const parado=calmo.matches, alvo=cena>=0?0:progresso();
  if(parado){p=Math.round(alvo);vel=0}else{const a=p;p+=(alvo-p)*(1-Math.exp(-dt*7));if(Math.abs(alvo-p)<.0005)p=alvo;vel=mix(vel,Math.abs(p-a)/dt,.12);T+=dt}
  if(teste!==null){cena=teste}else if(cena>=0){cena+=Math.min(.1,bruto/1000);if(cena>=FIMC)acabar()}
  if(!parado&&teste===null){if(bruto>24)lento++;if(++medindo>=40){if(lento>22){if(esc>.5){esc=Math.max(.5,esc*.8);dimensionar()}else if(cena>=0&&cena<7&&lento>38&&bruto>110)pular()}medindo=lento=0}}
  if(cena>=IMP+.5)root.classList.remove('em-cena');if(cena>IMP)cmd.hidden=true;
  ax+=(mx-ax)*.05;ay+=(my-ay)*.05;
  // órbitas: giram na tela principal e se alinham quando a viagem começa
  const solta=1-suave(p/.92);
  P.forEach(q=>{if(p<.04&&!parado)q.fi=volta(q.fi+dt*.085*Math.pow(P[0].r/q.r,1.5));const a=q.a0+q.fi*solta;q.p=[Math.cos(a)*q.r,0,Math.sin(a)*q.r]});
  P.forEach((q,i)=>{if(Math.abs(p-i-1)<1.3)paradas[i+1]=paradaDe(q,i%2?-1:1)});
  const i=Math.min(Math.floor(p),FIM-1), t=p-i, a=paradas[i], b=paradas[i+1], arco=Math.sin(Math.PI*t)*(i>=1?4.5:0);
  let c=V.add(V.mix(a.c,b.c,t),[0,arco,0]), f=V.uni(V.add(V.mix(a.f,b.f,t),[0,-arco*.05,0])), s=V.mix(a.s,b.s,t), lw=Math.exp(mix(Math.log(a.w),Math.log(b.w),t)), chama=1, warp=0, imp=[0,0], tp=[0,-3,0,0], hor=1;
  if(cena>=0){const q=cena, v=lim((q-7.6)/(IMP-7.6)), D=q<IMP?mix(560-q*2,DH*.8,Math.pow(v,3.2)):mix(DH*.8,DH,1-Math.pow(1-lim((q-IMP)/2.3),3)), k=entre(q,7.5,IMP), fs=ret?[0,.44]:[-asp*.3,.2];
    c=V.uni(a.c).map(x=>x*D);s=V.mix(fs,a.s,k);const kw=ret?1.25:1.5;lw*=DH/D*(q<IMP?kw:mix(kw,1,entre(q,IMP,IMP+1.3)));
    chama=mix(.12,1,entre(q,2.5,3.1))+.35*Math.exp(-Math.pow((q-3.1)*3,2))+(q>=IMP?1.4*Math.exp(-(q-IMP)*1.6):0);warp=entre(q,7.6,8.6)*(1-entre(q,IMP-.05,IMP+.25));hor=q<IMP?0:entre(q,IMP+.1,IMP+2.2);
    if(q>=IMP-.12)imp=[Math.min(1,(q-IMP+.12)*9)*Math.exp(-Math.max(0,q-IMP)*1.75),Math.max(0,q-IMP)*1.5];
    const u=lim((q-7.42)/1.75);if(q>7.42&&q<IMP)tp=[mix(ret?0:-.1,s[0],1-Math.pow(1-u,2.6)),mix(-1.05,s[1],1-Math.pow(1-u,2.6)),mix(.13,.012,1-Math.pow(1-u,2)),1];
  }
  const dr=parado?0:1;f=V.uni(V.add(f,[ax*.014*dr,ay*.012*dr,0]));
  const dx=V.uni(V.cross(f,[0,1,0])), up=V.cross(dx,f), Fk=F*(1-Math.min(.24,vel*.09))*(1-warp*.25);
  const rel=q=>V.add(q,c,-1), proj=q=>{const r=rel(q),z=V.dot(r,f);return[V.dot(r,dx)/z*Fk+s[0],V.dot(r,up)/z*Fk+s[1],z]};

  S.fill(0);
  if(p<.75&&hor>.001){const lin=ret?-.06:-.1, el=-59.1*Math.PI/180+Math.atan((lin-s[1])/F)-((1-hor)*26+p*58)*Math.PI/180;S.set([...V.add(f.map(x=>x*Math.cos(el)*14),up,Math.sin(el)*14),12.05],0)}
  const vis=Math.max(lim(1-p*1.25),0), some=1-lim((p-N-.15)*1.8);
  P.forEach((q,k)=>{const longe=Math.abs(p-(k+1));if((longe<2.2||p<1.3)&&some>0)S.set([...rel(q.p),q.R*some*(1+vis*(ret?1.05:1.15))],4*q.k)});
  seu.pulso*=parado?0:Math.exp(-dt*3.2);
  const ch=lim((p-CRIA+1.15)*1.5);
  if(p>CRIA-1.1){const R=MEU.R*(1-.55*seu.pulso)*ch*(1+lim(p-CRIA)*1.6);S.set([...rel(MEU.p),R],28);
    seu.luas.forEach(l=>{if(!l.on)return;const an=T*(.34-.028*l.i)+l.i*2.4,rr=MEU.R*(1.9+.07*l.i),inc=.5*Math.sin(l.i*2.2);
      S.set([...rel(V.add(MEU.p,[Math.cos(an)*rr,Math.sin(an)*rr*inc,Math.sin(an)*rr])),MEU.R*(.105+.02*(l.i%3))*ch*(1-lim(p-CRIA))],40+4*l.i)})}
  cA.set(seu.A,21);cB.set(seu.B,21);cC.set(seu.C,21);cometasPasso(dt);

  // a marca: globo em cima, nome embaixo, centrados na estrela do sistema
  const e=proj([0,0,0]), hw=lw*asp, gr=hw*.4, alto=hw*2*CAPH, tot=gr*2.35+alto, wy=e[1]-tot*.5+alto*.5, gy=wy+alto*.5+gr*1.17;
  const L=[e[0]+(ax*.55+(parado?0:Math.sin(T*.35)*.3))*asp*.5, e[1]+ay*.18-.06];
  gl.viewport(0,0,cv.width,cv.height);
  gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform1f(U.uT,T);gl.uniformMatrix3fv(U.uM,false,[...dx,...up,...f]);gl.uniform1f(U.uF,Fk);gl.uniform2f(U.uSh,s[0],s[1]);
  gl.uniform4fv(U.uS,S);gl.uniform3fv(U.uA,cA);gl.uniform3fv(U.uB,cB);gl.uniform3fv(U.uC,cC);gl.uniform3fv(U.uO,rel([0,0,0]));
  gl.uniform4f(U.uW,e[0],wy,hw*MARG,e[2]>0?1:0);gl.uniform3f(U.uG,e[0],gy,gr);gl.uniform1f(U.uTA,TA);gl.uniform2f(U.uL,L[0],L[1]);gl.uniform1f(U.uFl,chama);gl.uniform1f(U.uRay,e[2]>0&&(cena<0||cena>8.8)?lim(.95-p*1.2):0);
  gl.uniform1f(U.uFill,vis);gl.uniform1f(U.uOrb,(cena>=0&&cena<IMP?.12:.62)*mix(1,.75,lim(p)));gl.uniform1fv(U.uOr,[...P.map(q=>q.r),MEU.r]);gl.uniform4fv(U.uU,seu.s);gl.uniform1f(U.uRing,ch*(1-seu.pulso));
  gl.uniform1f(U.uWarp,Math.max(warp,Math.min(.35,Math.max(0,vel-1.1)*.16)*(p>.8?1:0)));gl.uniform4f(U.uTp,...tp);gl.uniform2f(U.uImp,...imp);gl.uniform4fv(U.uCo,uCo);gl.uniform2fv(U.uCi,uCi);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(cena>=0)dirigir(cena,[e[0],e[1]]);
  palcoAtores(dt);

  root.classList.toggle('viajando',p>.4);
  const at=p>.55&&p<N+.6?Math.round(lim(p,1,N))-1:-1;
  if(at!==ativo){ativo=at;arts.forEach((x,k)=>x.classList.toggle('on',k===at));rail.forEach((x,k)=>k===at?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}
  const vr=cena>=0||ret?0:lim(1-p*4), pos=vr>.05?P.map(q=>{const o=proj(q.p);return[(o[0]/asp*.5+.5)*W,(.5-o[1]*.5)*H,q.R*2.15/o[2]*Fk*H/2,o[2]]}):[];
  rot.forEach((r,k)=>{let v=0;if(vr>.05){const q=proj(P[k].p),R=P[k].R*2.15/q[2]*Fk,x=(q[0]/asp*.5+.5)*W,y=(.5-(q[1]-R)*.5)*H;
      const h=V.uni(V.add(V.add(f.map(z=>z*Fk),dx,q[0]-s[0]),up,q[1]-R*1.6-s[1])), hc=[S[0],S[1],S[2]], bb=V.dot(hc,h), li=Math.hypot(...V.add(hc,h,-bb))>12.35, naM=Math.abs(q[0]-e[0])<hw*1.05&&q[1]-R<e[1]+tot*.6&&q[1]-R>e[1]-tot*.62;
      const cob=pos.some((o,j)=>j!==k&&Math.abs(o[0]-x)<o[2]+50&&Math.abs(o[1]-y-18)<o[2]+12);if(li&&!naM&&!cob&&x>70&&x<W-80&&y<H-20&&y>70){v=vr;r.style.transform=`translate(${x}px,${y}px) translate(-50%,0)`}}
    r.style.opacity=v;r.style.visibility=v>.05?'visible':'hidden'});
  if(!parado||Math.abs(alvo-p)>.6)pedir();
}
function pedir(){if(!vivo&&gl){vivo=true;requestAnimationFrame(quadro)}}

if(gl&&preparar()){
  prepararAtores();refazAnel=t=>{anel(t);pedir()};letreiro();medir();lerForm();
  document.fonts?.load('800 40px Anybody').then(()=>{refazAnel(seu.nome||'Seu negócio');medir()});
  addEventListener('scroll',pedir,{passive:true});document.addEventListener('visibilitychange',pedir);form.addEventListener('input',pedir);calmo.addEventListener('change',pedir);
  let rz;const re=()=>{clearTimeout(rz);rz=setTimeout(()=>{medir();pedir()},120)};addEventListener('resize',re);new ResizeObserver(re).observe(document.body);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vivo=true});
  cv.addEventListener('webglcontextrestored',()=>{texturas.length=0;if(preparar()){letreiro();anel(seu.nome||'Seu negócio');vivo=false;pedir()}else semGL()});
  ca.addEventListener('webglcontextlost',e=>{e.preventDefault();if(cena>=0)acabar();ga=null});ca.addEventListener('webglcontextrestored',()=>{ga=ctx(ca);prepararAtores()});
  const ini=P.findIndex(q=>'#'+q.id===location.hash);if(ini>=0){const ir=()=>{medir();scrollTo({top:anc[ini+1]+1,behavior:'instant'})};ir();if(document.readyState!=='complete')addEventListener('load',()=>setTimeout(ir,60))}
  p=progresso();if(root.classList.contains('em-cena'))comecar();else{acabar();pedir()}
}else{gl=null;semGL()}
// diálogos de textos legais
document.addEventListener('click',e=>{const b=e.target.closest('[data-abre]');if(b)document.getElementById(b.dataset.abre).showModal();else if(e.target.tagName==='DIALOG')e.target.close()});

// ferramentas de teste, só no servidor local
if(import.meta.env.DEV)window.__wc={set cena(v){teste=v;if(v!==null)elC.hidden=false;pedir()},get p(){return p},get anc(){return anc},ator(x){proxEsp=proxOvni=proxNave=proxCom=1e9;atores.length=0;if(x)atores.push(x)},get atores(){return atores},get esc(){return esc},set esc(v){esc=v;dimensionar()}};
