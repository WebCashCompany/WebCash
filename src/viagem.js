import * as Ceu from './planetas.glsl.js';
import { ATORES } from './atores.glsl.js';
import { criarMotor } from './motor.js';
import { WC_SOM as Som } from './som.js';
import { WC_WORD, WC_SUB } from './marca.js';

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
const cv=$('#ceu'), ca=$('#atores'); let mt=null, ma=null, gl=null, morto=false;
function semGL(){if(morto)return;morto=true;cena=-1;mt=ma=gl=null;root.classList.add('nogl');root.classList.remove('em-cena');for(const s of ['#cena','#cmd'])$(s).hidden=true;medirSemGL()}
function medirSemGL(){lerForm()}
const texturas=[];
function textura(un,c,mip,rep){
  if(!gl)return;
  gl.activeTexture(gl.TEXTURE0+un);if(!texturas[un])texturas[un]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texturas[un]);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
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
function arte(){ // relevo do medalhão, nas proporções da logo: R = nome, G = COMPANY 2025
  const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,1024);x.globalCompositeOperation='lighter';
  for(const [o,cor,meia,y] of [[WC_WORD,'#f00',.865,-.185],[WC_SUB[0],'#0f0',.45,-.485],[WC_SUB[1],'#0f0',.2,-.69]]){const k=meia*1024/o.w;x.save();x.translate(512-o.w*k/2,512-y*512+o.cap*k/2);x.scale(k,k);x.fillStyle=cor;x.fill(new Path2D(o.d));x.restore()}
  textura(3,c,true);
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
 .map(([id,n,R,k,A,B,C],i)=>({id,n,R,k,A:hex(A),B:hex(B),C:hex(C),a0:.5+i*.785,ah:0,r:30,p:[0,0,0]}));
const N=P.length, CRIA=N+1, FIM=N+2, MEU={R:1.6,r:54,p:[0,0,0]}, F=1.75;
let W=1,H=1,asp=1,ret=false,paradas=[],DH=64;
function paradaDe(pl,lado,extra=1){
  const u=V.uni(pl.p), v=[-u[2],0,u[0]], d=pl.R*(ret?F/(.7*Math.min(asp,.62)+.02):F/Math.min(.64,asp*.42))*extra, dir=V.uni([v[0]*.86-u[0]*.42,.2,v[2]*.86-u[2]*.42]);
  return{c:V.add(pl.p,dir,d),f:dir.map(x=>-x),s:ret?[0,.36]:[lado*asp*.45,.06],w:.12,g:.5};
}
// Composição da tela principal. O nome ocupa a largura toda, muito longe, no fundo do céu; o sistema
// planetário inteiro passa na frente dele. Cada planeta: x (fração da meia largura), altura e raio na tela.
// A órbita é calculada para passar exatamente por esse ponto.
const LUGAR={deitada:[[.52,.44,.098],[-.45,.40,.094],[-.63,.70,.062],[.40,.79,.046],[.83,.20,.122],[-.82,.24,.112],[-.37,.83,.036],[.73,.70,.066]],
  empe:[[.80,.58,.044],[-.82,.44,.046],[-.74,.74,.036],[.84,.33,.048],[.58,.80,.036],[-.86,.22,.050],[-.46,.92,.026],[-.06,.96,.026]]};
let linha=-.14, fundo=0;
function montar(){
  const deit=asp>1.05, e=deit?.27:.52, meia=Math.min(asp,2.6)*.965, alto=2*meia*CAPH;linha=deit?-.14:-.08;DH=deit?66:74;
  const raio=deit?.31:Math.min(.29,asp*.64), sy=deit?.53:.52, base=deit?linha-.03:linha+.15;fundo=base+alto*.5-sy; // centro do nome em relação ao medalhão
  const c=[0,Math.sin(e)*DH,Math.cos(e)*DH], f=[0,-Math.sin(e),-Math.cos(e)], up=[0,Math.cos(e),-Math.sin(e)], xa=deit?Math.min(asp,2.1):Math.min(asp,.8);
  P.forEach((p,i)=>{const [x,y,t]=LUGAR[deit?'deitada':'empe'][i], d=[x*xa/F,(y-sy)/F*up[1]+f[1],(y-sy)/F*up[2]+f[2]], k=-c[1]/d[1], q=V.add(c,d,k);p.r=Math.hypot(q[0],q[2]);p.ah=Math.atan2(q[2],q[0]);p.rh=t*k/F});
  const rm=Math.max(...P.map(p=>p.r))+9, am=.5+N*.785;MEU.r=rm;MEU.p=[Math.cos(am)*rm,0,Math.sin(am)*rm];
  paradas[0]={c,f,s:[0,sy],w:meia/asp,g:raio/meia};
  paradas[CRIA]=paradaDe(MEU,1,ret?1.9:1.62);if(ret)paradas[CRIA].s=[0,.5];
  paradas[FIM]={c:[30,64,150],f:V.uni([60,-6,150]),s:[0,0],w:ret?.3:.12,g:.5};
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

// celular: deslizar para o lado viaja entre os projetos
{const pal=$('.palco');let x0=0,y0=0;
pal.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
pal.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;if(ativo<0||Math.abs(x)<44||Math.abs(x)<Math.abs(y)*1.5)return;const n=ativo+1+(x<0?1:-1);pal.classList.add('sabe');if(n>=1&&n<=N)irPara(n)},{passive:true})}

const rot=P.map(p=>{const a=document.createElement('a');a.href='#'+p.id;a.tabIndex=-1;a.textContent=p.n;$('#rotulos').append(a);return a});
const H0={A:hex('#02060a'),B:hex('#0a121b'),C:[1,.6,.25]};

let teste=null; // validação: congela a abertura em um instante
let p=0,vel=0,T=8,ult=0,mx=0,my=0,ax=0,ay=0,vivo=false,ativo=-1,lento=0,medindo=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2},{passive:true});

/* ---------- abertura ---------- */
const AVALIA=1.7, IQ=9.7, IMP=IQ+AVALIA, FIMC=IMP+2.5; // antes de achar a marca, o alien avalia e descarta dois planetas
const falas=[[.5,1.75,'Esse aqui não…'],[1.95,3.2,'Esse também não.'],[4.95,6.1,'Espera. O que é aquilo?'],[6.25,7.55,'Achei. É a WebCash!'],[7.65,8.75,'É pra lá que a gente vai.'],[9.05,11.1,'Torpedo ligado. Segura!']];
const sons=[[.5,'fala'],[1.95,'fala'],[4.6,'sinal'],[4.95,'fala'],[6.25,'fala'],[7.65,'fala'],[9.02,'botao'],[9.3,'dobra'],[IMP,'impacto']];
// planetas sem graça vistos pela janela: [x, y, raio] em computador e celular, semente e cores
const FUNDO=[[[-.80,.40,.17],[-.52,.62,.085],[.2,3.4,1.2,7],'#1c0f0a','#8a4a2c','#d98a55'],[[-.02,.60,.10],[.52,.10,.075],[.5,2.4,.8,21],'#0d2230','#7fa9b8','#a9d6e6'],[[-.60,.72,.045],[.62,.70,.035],[.1,4,1.6,33],'#20242a','#6d7680','#b9c4cf'],[[-.93,.02,.075],[-.80,.12,.05],[.3,3,2,51],'#231a08','#8f7430','#e8c46a'],[[.10,.18,.03],[.12,.80,.026],[.6,3,1,64],'#0a201c','#3f8071','#7fd0ba']].map(([a,b,s,A,B,C])=>({a,b,c:{s,A:hex(A),B:hex(B),C:hex(C)}}));
const COMETAS_AB=[[.7,-.2,.95,-.45],[2.5,-1.05,.8,-.28],[3.9,.15,1.0,Math.PI+.5],[6.4,-.9,.95,-.5],[8.2,.1,.85,Math.PI+.35]];
let cena=-1, somN=0, falaI=-2, espera=0, comN=0;
const PRECISA=['CEU','MEDALHA','FEIXES','DOBRA','EFEITO','CORPO7'], elCarga=$('#carga');
// a abertura só começa com tudo compilado; se demorar demais, vai direto para a tela principal
function carregando(){
  if(!espera)return false;mt.quadro();ma?.quadro();const ok=PRECISA.map(n=>mt.pronto(n)).filter(Boolean).length+(ma?.pronto('ATOR0')?1:0);
  elCarga.lastElementChild.style.transform=`scaleX(${ok/(PRECISA.length+1)})`;
  if(ok>PRECISA.length){espera=0;elCarga.hidden=true;return false}
  if(performance.now()-espera>9000){espera=0;elCarga.hidden=true;acabar();return false}return true;
}
const elC=$('#cena'),elF=$('#fala'),elM=$('.mira'),elCasco=$('.casco'),elPainel=$('.painel'),cmd=$('#cmd'),btSom=$('#som');
const GLIFOS='ΔΨΞΛΩΣΦЖЧШѦҖ⌖⍜⍝⎔⏃⏚⌰⟟⋔';
function comecar(foco){
  if(calmo.matches||!mt||!ma)return acabar();
  scrollTo({top:0,behavior:'instant'});p=0;root.classList.add('em-cena');elC.hidden=cmd.hidden=false;elC.className='';cena=0;somN=0;falaI=-2;comN=0;cometa=null;espera=performance.now();elCarga.hidden=false;atores.length=0;lento=medindo=0;Som?.inicio();if(foco)$('#pula').focus({preventScroll:true});pedir();
}
function acabar(){
  espera=0;elCarga.hidden=true;  const f=root.classList.contains('em-cena');cena=-1;elC.hidden=cmd.hidden=true;root.classList.remove('em-cena');Som?.fim();vez=0;prox=T+1.6;
  try{sessionStorage.setItem('wc-abertura','1')}catch{}if(f&&document.activeElement===document.body)$('main').focus?.({preventScroll:true});
}
function pular(){if(espera)return acabar();if(cena>=0&&cena<IMP-.12){cena=IMP-.12;somN=sons.length-1}}
$('#pula').addEventListener('click',pular);
btSom.addEventListener('click',()=>{const v=Som.alternar();btSom.setAttribute('aria-pressed',v);btSom.textContent=v?'Desligar som':'Ligar som'});
$('#rever').addEventListener('click',()=>comecar(true));
for(const e of ['wheel','touchmove'])addEventListener(e,()=>{if(cena>1.2)pular()},{passive:true});
addEventListener('keydown',e=>{if(cena>=0&&e.key==='Escape')pular()});
const rotuloM=elM.querySelector('span');
function dirigir(t,L){ // HUD, legenda e casco em função do instante t
  const q=t-AVALIA;
  while(somN<sons.length&&t>=sons[somN][0]){if(t-sons[somN][0]<.5)Som?.toca(sons[somN][1]);somN++}
  const fi=falas.findIndex(f=>t>=f[0]&&t<f[1]), f=falas[fi];
  if(fi!==falaI){falaI=fi;if(f)elF.lastElementChild.textContent=f[2]}
  elF.style.opacity=f?Math.min(entre(t,f[0],f[0]+.12),1-entre(t,f[1]-.2,f[1])):0;
  if(f){const n=(t-f[0]-.12)*34;elF.children[1].textContent=[...f[2]].map((c,i)=>i<n-7||c===' '?c:i<n+5?GLIFOS[(i*7+(t*24|0))%GLIFOS.length]:'').join('')}
  const achou=q>2.9;elC.classList.toggle('achou',achou);elC.classList.toggle('fogo',q>7.32);
  // a mira passa por dois planetas antes de travar na marca
  const pt=k=>{const o=FUNDO[k][ret?'b':'a'];return[o[0]*asp,o[1]]}, A=pt(0),B=pt(1), m1=entre(t,1.7,2.15), m2=entre(q,2.6,3.15);
  const x=mix(mix(A[0],B[0],m1),L[0],m2), y=mix(mix(A[1],B[1],m1),L[1],m2), vai=Math.sin(Math.PI*m1)+Math.sin(Math.PI*m2);
  const nao=!achou&&((t>.95&&t<1.7)||(t>2.55&&t<4.2)), txt=achou?'Sinal encontrado':nao?'Descartado':'Analisando';
  if(rotuloM.textContent!==txt)rotuloM.textContent=txt;elM.classList.toggle('nao',nao);
  elM.style.opacity=entre(t,.25,.6)*(1-entre(q,7.6,8));
  elM.style.transform=`translate(${(x/asp*.5+.5)*W}px,${(.5-y*.5)*H}px) translate(-50%,-50%) scale(${(achou?1:.86)+vai*.35}) rotate(${vai*14}deg)`;
  const tr=entre(q,7.3,7.9)*(1-entre(q,IQ-.1,IQ)), sx=Math.sin(t*71)*tr*9+Math.sin(t*2.1)*3, sy=Math.cos(t*83)*tr*8+Math.sin(t*1.7)*3, z=entre(q,IQ-.25,IQ+.35);
  elCasco.style.transform=`translate(${sx}px,${sy}px) scale(${1+tr*.03+z*2.4})`;elPainel.style.transform=`translate(${sx*.6}px,${sy*.8+z*300}px)`;
  elC.style.opacity=entre(t,0,.6)*(1-entre(q,IQ,IQ+.35));
  $('#dist').textContent=Math.max(0,Math.round(420*(1-entre(q,7.6,IQ)))).toLocaleString('pt-BR');$('#vel').textContent=(q<7.5?.2:mix(.2,99.9,entre(q,7.5,IQ))).toFixed(1).replace('.',',');
}

/* ---------- atores: piloto, espião, OVNI, nave, cometas ---------- */
const atores=[]; let cometa=null, prox=1e9, vez=0;
// uma atração por vez, em ordem, com pausa entre elas
const FILA=['cometa','nave','cometa','ovni','cometa','esp'];
const al=(a,b)=>a+Math.random()*(b-a);
function piloto(t){
  const D=[-.95,-2.88,1.12]; // mão direita em repouso, no comando
  const ch=[[-1.7,.75,.02,.03],[-1.0,1.12,-.02,.06],[-.75,.98,.0,-.08],[-.45,1.12,.0,.1],[-.1,.98,.0,-.02],[.35,.34,-.08,.03],[.75,.52,-.06,-.1],[1.1,.32,-.06,.1],[1.5,.42,-.04,-.02],[2.5,.4,.1,-.03],[2.95,.4,.12,-.03],[3.35,1.05,-.08,.06],[4.4,1.12,-.1,.08],[4.85,-.04,.02,-.1],[5.8,-.06,.04,.12],[6.25,1.0,-.06,.05],[6.9,.7,.25,.02],[7.35,.6,.34,-.03],[7.9,1.0,-.06,.03],[10,1.05,-.1,.05]];
  const co=[-1.36,-2.72,.42], br=[[-9,co,D],[4.9,co,D],[5.75,[-1.5,-2.0,.62],[-2.2,-1.3,.75]],[6.75,[-1.5,-1.98,.62],[-2.24,-1.26,.75]],[7.12,[-1.5,-1.75,.7],[-1.9,-1.55,1.05]],[7.32,[-1.42,-2.45,.7],[-1.9,-2.72,.86]],[8,[-1.42,-2.45,.7],[-1.9,-2.72,.86]],[8.5,co,D],[12,co,D]];
  const seg=l=>{let i=0;while(i<l.length-2&&t>=l[i+1][0])i++;return[l[i],l[i+1],suave((t-l[i][0])/(l[i+1][0]-l[i][0]))]};
  const [a,b,k]=seg(ch),[c,d,j]=seg(br), pisca=Math.max(0,1-Math.abs(((t+11.9)%2.7)-.1)/.09), arr=entre(t,3.3,3.5)*(1-entre(t,6.2,6.8))*.9+entre(t,7.7,8.2);
  const cab=[1,2,3].map(i=>mix(a[i],b[i],k));cab[1]+=Math.sin(t*1.9)*.02;
  return{cab,ol:[mix(-.55,0,entre(t,4.5,4.8)*(1-entre(t,5.9,6.2))),.05-entre(t,6.7,7)*(1-entre(t,7.4,7.7))*.5,pisca,arr],co:V.mix(c[1],d[1],j),mao:V.mix(c[2],d[2],j),
    ex:[entre(t,5.2,5.6)*(1-entre(t,6.8,7.05)),entre(t,7.24,7.32),entre(t,7.5,7.8)*(.75+.25*Math.sin(t*47)),entre(t,4.7,5)*(1-entre(t,6.3,6.8))+entre(t,7.35,7.5)*.8]};
}
function desenha(a){
  const k=ca.width/W, R=[a.x*k,(H-a.y-a.h)*k,a.w*k,a.h*k], g=a.gl||[0,0], u={uV:R,uQ:a.q,uT:T,uCab:a.cab||[0,0,0],uOl:a.ol||[0,0,0,0],uCo:a.co||[0,0,0],uMao:a.mao||[0,0,1],uEx:a.ex||[0,0,0,0],uGl:g,uGi:a.gi||[0,0,0]};
  if(g[0]<=.01)return ma.desenhar('ATOR'+a.md,'alfa',R,u);
  const s=g[0]*R[3]*.022,G=ma.gl; // glitch: um passe por canal de cor, cada um deslocado
  [[s,0],[0,0],[-s,0]].forEach((c,i)=>{G.colorMask(i===0,i===1,i===2,i===1);ma.desenhar('ATOR'+a.md,'alfa',R,u,{uCn:c})});G.colorMask(true,true,true,true);
}
let sujo=false;
function palcoAtores(dt){
  if(!ma||ma.perdido())return;ma.quadro();const L=[];
  if(cena>=0&&cena<IMP+.4){const t=cena-AVALIA,z=entre(t,IQ-.25,IQ+.35),tr=entre(t,7.3,7.9), al2=ret?Math.min(H*.46,W*1.02):Math.min(H*.9,W*.58), h=al2*(1+z*1.4);
    L.push({md:0,x:(ret?W*.5-h*.46:W*.965-h)+z*W*.3+Math.sin(t*67)*tr*4,y:H*.945-h+z*H*.5+(1-entre(cena,0,1.1))*30+Math.cos(t*79)*tr*4,w:h,h,q:[-.78,-.98,2.56],...piloto(t)})}
  else if(cena<0&&!calmo.matches){
    if(T>prox&&!atores.length&&!cometa&&vel<.9){
      const tp=FILA[vez++%FILA.length], d=Math.random()<.5?1:-1, i=Math.round(p), pode=tp==='cometa'||p<FIM-.5&&(tp!=='esp'||!form.contains(document.activeElement));
      prox=T+1;
      if(pode&&tp==='cometa')novoCometa(-d*al(.5,1.05)*asp,al(.72,1.02),d>0?al(-.6,-.22):Math.PI+al(.22,.6));
      if(pode&&tp==='ovni')atores.push({tp,t:0,d:8.5,s:d,y:ret?al(.07,.1):al(.1,.2),z:ret?68:al(190,240)});
      if(pode&&tp==='nave')atores.push({tp,t:0,d:ret?6:7.5,s:d,y:ret?al(.08,.3):al(.12,.38),y2:al(-.14,.1),z:ret?62:al(130,200)});
      if(pode&&tp==='esp'){atores.push({tp,t:0,d:5.6,s:p<.5?1:(i===CRIA||(i-1)%2===0?1:-1),z:ret?Math.min(136,W*.35):Math.min(430,H*.46),sd:Math.random()*99});Som?.toca('glitch')}
    }
    for(let i=atores.length-1;i>=0;i--){const a=atores[i];if(!a.fixo)a.t+=dt;const u=a.t/a.d;if(u>=1){atores.splice(i,1);prox=T+al(2.4,4);continue}
      if(a.tp==='ovni'){const k=u<.38?.27*(1-Math.pow(1-u/.38,3)):u<.72?.27+(u-.38)*.06:.29+Math.pow((u-.72)/.28,3)*1.0, x=a.s>0?k:1-k, w=a.z*1.5,h=a.z*1.5, vx=u<.38?1-u/.38:u>.72?(u-.72)/.28*1.6:0;
        L.push({md:2,x:x*(W+w)-w*1.0+w*0,y:H*a.y+Math.sin(a.t*1.7)*9-(u>.72?Math.pow((u-.72)/.28,3)*H*.3:0),w,h,q:[0,-.75,2.1],gi:[0,a.s*vx*.42+Math.sin(a.t*2)*.05,entre(u,.4,.46)*(1-entre(u,.66,.72))]})}
      if(a.tp==='nave'){const w=a.z*2.1,h=a.z*.8,x=(a.s>0?u:1-u);L.push({md:3,x:x*(W+w)-w,y:H*mix(a.y,a.y+a.y2,suave(u)),w,h,q:[0,.02,1.05],gi:[a.s>0?.42:Math.PI-.42,.34+.12*Math.sin(a.t*.9),0]})}
      if(a.tp==='esp'){const t=a.t,ent=entre(t,.25,.95)*(1-entre(t,a.d-.55,a.d-.15)),z=a.z, x=a.s>0?mix(W-z*.12,W-z*.74,ent):mix(-z*.88,-z*.26,ent), y=ret?(p<.5?H*.44:H*.2):H*.36;
        const cx=x+z/2,gx=lim(((mx*.5+.5)*W-cx)/(W*.5),-1,1),gy=lim((H*(.5-my*.5)-(y+z*.45))/(H*-.5),-1,1), g=Math.max(1-entre(t,.0,.75),entre(t,a.d-.7,a.d-.3),Math.abs(((t*.61+a.sd)%1.9)-.1)<.09?.75:0), pc=Math.max(0,1-Math.abs(((t+.2)%1.9)-.1)/.09);
        L.push({md:1,x,y,w:z,h:z,q:[0,-.32,1.72],cab:[a.s*.06-gx*.13,-gy*.16-.05,a.s*(.34+.06*Math.sin(t*1.3))],ol:[gx*.4,gy*.4+.08,pc,.55+.45*entre(t,1.1,1.3)*(1-entre(t,2.1,2.5))],ex:[0,0,0,.45+.55*entre(t,2,2.4)],gl:[g,a.sd]})}
    }}
  if(L.length||sujo)ma.limpar();sujo=L.length>0;L.forEach(desenha);
}
let rastro=null;
function novoCometa(x,y,a){cometa={t:0,d:al(1.9,2.8),x,y,a,v:al(.9,1.5),l:al(.4,.85),z:(ret?.7:1)*al(.008,.015)}}
function cometasPasso(dt){
  rastro=null;if(calmo.matches)return;
  if(cena>=0&&cena<IMP-2&&comN<COMETAS_AB.length&&cena>=COMETAS_AB[comN][0]){const [,x,y,a]=COMETAS_AB[comN++];novoCometa(x*asp,y,a)}
  const c=cometa;if(!c)return;c.t+=dt;const u=c.t/c.d;if(u>=1){cometa=null;prox=T+al(2,3.4);return}
  rastro={uCo:[c.x+Math.cos(c.a)*c.v*c.t,c.y+Math.sin(c.a)*c.v*c.t,c.a,Math.min(1,u*6)*Math.min(1,(1-u)*4)],uCi:[c.l,c.z]};
}

/* ---------- quadro ---------- */
let giro=0;
const volta=x=>{x=(x+Math.PI)%(2*Math.PI);return x<0?x+Math.PI:x-Math.PI};
function quadro(agora){
  vivo=false;if(document.hidden||!mt||mt.perdido()){ult=0;return}
  if(carregando()){ult=0;return pedir()}
  const bruto=ult?agora-ult:16, dt=Math.min(.05,bruto/1000);ult=agora;
  const parado=calmo.matches, alvo=cena>=0?0:progresso();
  if(parado){p=Math.round(alvo);vel=0}else{const a=p;p+=(alvo-p)*(1-Math.exp(-dt*7));if(Math.abs(alvo-p)<.0005)p=alvo;vel=mix(vel,Math.abs(p-a)/dt,.12);T+=dt}
  if(teste!==null){cena=teste}else if(cena>=0){cena+=Math.min(.1,bruto/1000);if(cena>=FIMC)acabar()}
  if(!parado&&teste===null){if(bruto>24)lento++;if(++medindo>=40){if(lento>22){if(esc>.5){esc=Math.max(.5,esc*.8);dimensionar()}else if(cena>=0&&cena<7&&lento>38&&bruto>110)pular()}medindo=lento=0}}
  if(cena>=IMP+.5)root.classList.remove('em-cena');if(cena>IMP)cmd.hidden=true;
  ax+=(mx-ax)*.05;ay+=(my-ay)*.05;
  // na tela principal cada planeta fica parado na sua órbita; ao viajar, eles se alinham em rota
  const solta=1-suave(p/.92);if(!parado)giro+=dt*lim(p*1.6-.2);
  P.forEach(q=>{const a=q.a0+volta(q.ah-q.a0)*solta;q.p=[Math.cos(a)*q.r,0,Math.sin(a)*q.r]});
  P.forEach((q,i)=>{if(Math.abs(p-i-1)<1.3)paradas[i+1]=paradaDe(q,i%2?-1:1)});
  const i=Math.min(Math.floor(p),FIM-1), t=p-i, a=paradas[i], b=paradas[i+1], arco=Math.sin(Math.PI*t)*(i>=1?4.5:0);
  let c=V.add(V.mix(a.c,b.c,t),[0,arco,0]), f=V.uni(V.add(V.mix(a.f,b.f,t),[0,-arco*.05,0])), s=V.mix(a.s,b.s,t), lw=Math.exp(mix(Math.log(a.w),Math.log(b.w),t)), gk=mix(a.g,b.g,t), chama=1, warp=0, imp=[0,0], tp=[0,-3,0,0], hor=1;
  if(cena>=0){const q=cena-AVALIA, v=lim((q-7.6)/(IQ-7.6)), D=q<IQ?mix(560-q*2,DH*.8,Math.pow(v,3.2)):mix(DH*.8,DH,1-Math.pow(1-lim((q-IQ)/2.3),3)), k=entre(q,7.5,IQ), fs=ret?[0,.44]:[-asp*.3,.2];
    c=V.uni(a.c).map(x=>x*D);s=V.mix(fs,a.s,k);const kw=ret?1.1:.95;lw*=DH/D*(q<IQ?kw:mix(kw,1,entre(q,IQ,IQ+1.3)));
    chama=mix(.3,1,entre(q,2.5,3.1))+.35*Math.exp(-Math.pow((q-3.1)*3,2))+(q>=IQ?1.4*Math.exp(-(q-IQ)*1.6):0);warp=entre(q,7.6,8.6)*(1-entre(q,IQ-.05,IQ+.25));hor=q<IQ?0:entre(q,IQ+.1,IQ+2.2);
    if(q>=IQ-.12)imp=[Math.min(1,(q-IQ+.12)*9)*Math.exp(-Math.max(0,q-IQ)*1.75),Math.max(0,q-IQ)*1.5];
    const u=lim((q-7.42)/1.75);if(q>7.42&&q<IQ)tp=[mix(ret?0:-.1,s[0],1-Math.pow(1-u,2.6)),mix(-1.05,s[1],1-Math.pow(1-u,2.6)),mix(.13,.012,1-Math.pow(1-u,2)),1];
  }
  const dr=parado||cena>=0?0:1, solto=lim(1-p*1.4);f=V.uni(V.add(f,[ax*.014*dr*(1-solto),ay*.012*dr*(1-solto),0]));
  c=V.add(c,[(ax*1.5+Math.sin(T*.21)*.7)*dr*solto,(ay*.8+Math.sin(T*.17)*.3)*dr*solto,0]);
  const dx=V.uni(V.cross(f,[0,1,0])), up=V.cross(dx,f), Fk=F*(1-Math.min(.24,vel*.09))*(1-warp*.25);
  const rel=q=>V.add(q,c,-1), proj=q=>{const r=rel(q),z=V.dot(r,f);return[V.dot(r,dx)/z*Fk+s[0],V.dot(r,up)/z*Fk+s[1],z]};

  // lista do que será desenhado, com posição relativa à câmera
  const corpos=[]; let horiz=[0,0,0,0];
  if(p<.75&&hor>.001){const lin=linha, el=-59.1*Math.PI/180+Math.atan((lin-s[1])/F)-((1-hor)*26+p*58)*Math.PI/180;horiz=[...V.add(f.map(x=>x*Math.cos(el)*14),up,Math.sin(el)*14),12.05]}
  const vis=lim(1-p*1.25), some=1-lim((p-N-.15)*1.8);
  P.forEach((q,k)=>{if((Math.abs(p-(k+1))<2.2||p<1.3)&&some>0)corpos.push({n:'CORPO'+q.k,k:q.k,e:[...rel(q.p),mix(q.R,q.rh,suave(vis))*some],c:q})});
  seu.pulso*=parado?0:Math.exp(-dt*3.2);
  const ch=lim((p-CRIA+1.15)*1.5); let meu=null;
  if(p>CRIA-1.1&&p<FIM-.02){const R=MEU.R*(1-.55*seu.pulso)*ch;meu=[...rel(MEU.p),R];corpos.push({n:'CORPO7',k:7,e:meu,c:seu});
    seu.luas.forEach(l=>{if(!l.on)return;const an=T*(.34-.028*l.i)+l.i*2.4,rr=MEU.R*(1.9+.07*l.i),inc=.5*Math.sin(l.i*2.2);
      corpos.push({n:'LUA',k:0,e:[...rel(V.add(MEU.p,[Math.cos(an)*rr,Math.sin(an)*rr*inc,Math.sin(an)*rr])),MEU.R*(.105+.02*(l.i%3))*ch*(1-lim(p-CRIA))],c:{A:[0,0,0],B:[0,0,0],C:seu.C},s:l.i*5})})}
  if(cena>=0&&cena<IMP){const q=cena-AVALIA,k=entre(q,7.65,8.9),e0=proj([0,0,0]);
    FUNDO.forEach((o,i)=>{const [x,y,R]=o[ret?'b':'a'],u=mix(x*asp+Math.sin(T*.05+i*2)*.02+cena*.004*(i%2?1:-1),0,0),a=e0[0]+(u-e0[0])*(1+k*7),b=e0[1]+(y-e0[1])*(1+k*7),z=30+i;
      if(k<.98)corpos.push({n:'CORPO7',k:7,e:[...V.add(V.add(f.map(v=>v*z),dx,(a-s[0])/Fk*z),up,(b-s[1])/Fk*z),R*(1+k*5)/Fk*z],c:o.c})})}
  cometasPasso(dt);

  // a marca: globo em cima, nome embaixo, centrados na estrela do sistema
  const e=proj([0,0,0]), hw=lw*asp, gr=hw*gk, meia=paradas[0].w*asp, longe=cena>=0?entre(cena,IMP+.25,IMP+2.1):1, wx=s[0], wy=s[1]+fundo*hw/meia*(cena>=0&&cena<IMP?1.45:mix(1.45,1,longe)), gy=e[1];
  const L=[wx+(ax*.55+(parado?0:Math.sin(T*.35)*.3))*asp*.5, wy+ay*.12+.02];
  // medalhão: balança de leve e, de tempos em tempos, dá uma volta completa
  const fy=parado?-.28:.27*Math.sin(T*.55)+ax*.16+2*Math.PI*suave((T%17-13)/2.6), fx=(parado?0:.07*Math.sin(T*.37))-ay*.16-.03, [cy,sy_,cx,sx_]=[Math.cos(fy),Math.sin(fy),Math.cos(fx),Math.sin(fx)];
  const girado=[cy,sx_*sy_,-cx*sy_, 0,cx,sx_, sy_,-sx_*cy,cx*cy];
  const cw=cv.width,chh=cv.height,px=(a,b,c,d)=>[(a/asp*.5+.5)*cw,(b*.5+.5)*chh,(c-a)/asp*.5*cw,(d-b)*.5*chh]; // uv -> px
  const com={uR:[cw,chh],uT:T,uM:[...dx,...up,...f],uF:Fk,uSh:s,uO:rel([0,0,0]),uW:[wx,wy,hw*MARG,e[2]>0?1:0],uG:[e[0],gy,gr],uL:L,uFl:chama,uFill:vis,uWarp:Math.max(warp,Math.min(.35,Math.max(0,vel-1.1)*.16)*(p>.8?1:0)),uTA:TA};
  const raio=(cena>=0?mix(.8,asp>1.05?.34:.42,longe):asp>1.05?.34:.42)*(e[2]>0&&(cena<0||cena>8.8+AVALIA)?lim(.95-p*1.2):0);
  const area=(E,folga)=>{const c=[E[0],E[1],E[2]],z=V.dot(c,f),R=E[3]*folga;if(z<=R*1.05)return z<-R?0:null;const q=z*z-R*R,ex=(v,o)=>{const m=R*Math.sqrt(Math.max(v*v+q,0));return[(v*z-m)/q*Fk+o,(v*z+m)/q*Fk+o]},X=ex(V.dot(c,dx),s[0]),Y=ex(V.dot(c,up),s[1]);return px(X[0],Y[0],X[1],Y[1])};
  const corpo=(n,k,E,c,folga,sem)=>{if(E[3]<=0)return;let a,extra={};
    const z=E[0]*f[0]+E[1]*f[1]+E[2]*f[2];
    if(k===0&&n!=='LUA'||c===seu||n==='LUA'||z<E[3]*2.2){a=area(E,folga);if(a===0)return}
    else{ // corrige a distorção da perspectiva: mesma posição e tamanho, sem esticar perto das bordas
      const C=[E[0],E[1],E[2]],u=V.dot(C,dx)/z*Fk+s[0],v=V.dot(C,up)/z*Fk+s[1],m=E[3]*folga/z*Fk*1.12;if(Math.abs(u)-m>asp||Math.abs(v)-m>1)return;
      const D=f.map(q=>q*z);extra={uSh:[u,v],uO:V.add(com.uO,V.add(D,C,-1))};E=[...D,E[3]];a=px(u-m,v-m,u+m,v+m)}
    mt.desenhar(n,'alfa',a,com,extra,{uE:E,uA:c.A,uB:c.B,uC:c.C,uU:k===7?c.s:[sem||0,0,0,0],uTi:k===0?.2:k===5?.18:.32,uGi:(giro*(k===0?.004:k===2?.16:.05)+k*1.7)%(2*Math.PI)})};
  const marca=()=>{if(e[2]>0)mt.desenhar('MEDALHA','alfa',px(e[0]-gr*1.18,gy-gr*1.18,e[0]+gr*1.18,gy+gr*1.18),com,{uMb:girado,uTg:parado?.4:T*.38})};
  mt.quadro();
  if(!mt.desenhar('CEU','opaco',null,com,{uNo:[lim(1-suave(p/.75)),longe],uOrb:(cena>=0&&cena<IMP?.12:ret?.42:.62)*mix(1,.75,lim(p)),uOr:[...P.map(q=>q.r),MEU.r]}))mt.limpar();
  if(com.uWarp>.01)mt.desenhar('DOBRA','tela',null,com);
  if(raio>.01)mt.desenhar('FEIXES','tela',null,com,{uRay:raio,uE:horiz});
  if(rastro)mt.desenhar('COMETA','tela',null,com,rastro);
  const dist=c=>V.dot([c.e[0],c.e[1],c.e[2]],f), de=Math.hypot(...com.uO); let feita=false;
  corpos.sort((a,b)=>dist(b)-dist(a)).forEach(c=>{if(!feita&&dist(c)<de){marca();feita=true}corpo(c.n,c.k,c.e,c.c,c.k===0?1.02:1.42,c.s);if(c.k===7&&c.c===seu&&ch*(1-seu.pulso)>.01)mt.desenhar('ANEL','alfa',area(c.e,1.86)||null,com,{uE:c.e,uC:seu.C,uRing:ch*(1-seu.pulso)*(1-lim((p-CRIA)*1.4))})});
  if(!feita)marca();
  if(horiz[3])corpo('CORPO0',0,horiz,H0,1.07);
  if(tp[3]>.01||imp[0]>.001)mt.desenhar('EFEITO','tela',null,com,{uTp:tp,uImp:imp});
  if(cena>=0)dirigir(cena,[e[0],e[1]]);
  palcoAtores(dt);

  root.classList.toggle('viajando',p>.4);
  const at=p>.55&&p<N+.6?Math.round(lim(p,1,N))-1:-1;
  if(at!==ativo){ativo=at;arts.forEach((x,k)=>x.classList.toggle('on',k===at));rail.forEach((x,k)=>k===at?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}
  const vr=cena>=0||ret?0:lim(1-p*4), pos=vr>.05?P.map(q=>{const o=proj(q.p);return[(o[0]/asp*.5+.5)*W,(.5-o[1]*.5)*H,q.rh/o[2]*Fk*H/2,o[2]]}):[];
  rot.forEach((r,k)=>{let v=0;if(vr>.05){const q=proj(P[k].p),R=P[k].rh/q[2]*Fk,x=(q[0]/asp*.5+.5)*W,y=(.5-(q[1]-R)*.5)*H;
      const h=V.uni(V.add(V.add(f.map(z=>z*Fk),dx,q[0]-s[0]),up,q[1]-R*1.6-s[1])), hc=[horiz[0],horiz[1],horiz[2]], bb=V.dot(hc,h), li=Math.hypot(...V.add(hc,h,-bb))>12.35, naM=Math.hypot(q[0]-e[0],q[1]-R-e[1])<gr*1.1;
      const cob=pos.some((o,j)=>j!==k&&Math.abs(o[0]-x)<o[2]+50&&Math.abs(o[1]-y-18)<o[2]+12);if(li&&!naM&&!cob&&x>70&&x<W-80&&y<H-20&&y>70){v=vr;r.style.transform=`translate(${x}px,${y}px) translate(-50%,0)`}}
    r.style.opacity=v;r.style.visibility=v>.05?'visible':'hidden'});
  if(!parado||Math.abs(alvo-p)>.6||faltam())pedir();
}
function pedir(){if(!vivo&&mt){vivo=true;requestAnimationFrame(quadro)}}

const PROGS={...Object.fromEntries(['CEU','COMETA','DOBRA','FEIXES','MEDALHA','EFEITO','ANEL','LUA'].map(n=>[n,Ceu[n]])),...Object.fromEntries(Ceu.CORPOS.map((s,i)=>['CORPO'+i,s]))};
const ORDEM=['CEU','MEDALHA','FEIXES','DOBRA','EFEITO','CORPO7','CORPO0','CORPO8','CORPO9','CORPO1','CORPO2','CORPO3','CORPO4','CORPO5','CORPO6','COMETA','LUA','ANEL'];
const faltam=()=>ORDEM.some(n=>!mt.pronto(n)&&!mt.falhou(n));
let nasceu=performance.now();
if(location.hash!=='#sem-webgl')mt=criarMotor(cv,false,fim=>{if(fim)semGL();else if(cena>=0)acabar()});
if(mt){
  gl=mt.gl;mt.registrar(PROGS);ORDEM.forEach(mt.pedir);
  if(!calmo.matches){ma=criarMotor(ca,true,fim=>{if(cena>=0)acabar();if(fim)ma=null});if(ma){const n=ATORES.map((_,i)=>'ATOR'+i);ma.registrar(Object.fromEntries(ATORES.map((s,i)=>[n[i],s])));n.forEach(ma.pedir)}}
  mt.aoVoltar=()=>{texturas.length=0;esc=Math.min(esc,.75);dimensionar();ORDEM.forEach(mt.pedir);letreiro();arte();anel(seu.nome||'Seu negócio');nasceu=performance.now();vivo=false;pedir()};
  // vigia: se o céu não desenhar em 12 s, entra a versão sem 3D em vez de uma tela vazia
  const vigia=setInterval(()=>{if(!mt||mt.pronto('CEU')&&mt.pronto('MEDALHA'))return clearInterval(vigia);if(performance.now()-nasceu>12000||mt.falhou('CEU')||mt.falhou('MEDALHA')){clearInterval(vigia);semGL()}},500);
  refazAnel=t=>{anel(t);pedir()};letreiro();arte();medir();lerForm();
  document.fonts?.load('800 40px Anybody').then(()=>{if(!mt)return;refazAnel(seu.nome||'Seu negócio');medir()});
  addEventListener('scroll',pedir,{passive:true});document.addEventListener('visibilitychange',pedir);form.addEventListener('input',pedir);calmo.addEventListener('change',pedir);
  let rz;const re=()=>{clearTimeout(rz);rz=setTimeout(()=>{if(mt){medir();pedir()}},120)};addEventListener('resize',re);new ResizeObserver(re).observe(document.body);
  const ini=P.findIndex(q=>'#'+q.id===location.hash);if(ini>=0){const ir=()=>{medir();scrollTo({top:anc[ini+1]+1,behavior:'instant'})};ir();if(document.readyState!=='complete')addEventListener('load',()=>setTimeout(ir,60))}
  p=progresso();if(root.classList.contains('em-cena'))comecar();else{acabar();pedir()}
}else semGL();
// diálogos de textos legais
document.addEventListener('click',e=>{const b=e.target.closest('[data-abre]');if(b)document.getElementById(b.dataset.abre).showModal();else if(e.target.tagName==='DIALOG')e.target.close()});

// ferramentas de teste, só no servidor local
if(import.meta.env.DEV)window.__wc={perder(){const x=mt.gl.getExtension('WEBGL_lose_context');x.loseContext();return x},get motor(){return mt},set cena(v){teste=v;if(v!==null)elC.hidden=false;pedir()},get p(){return p},get anc(){return anc},ator(x){prox=1e9;cometa=null;atores.length=0;if(x)atores.push(x)},get atores(){return atores},get cometa(){return cometa},get esc(){return esc},set esc(v){esc=v;dimensionar()}};
