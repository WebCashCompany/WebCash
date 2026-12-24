// Personagens em 3D por raymarching, um programa para cada: 0 piloto, 1 espião, 2 OVNI, 3 nave.
// `mapa` é chamada em só dois pontos do código: cada chamada extra é copiada inteira pelo
// compilador do DirectX e multiplica o tempo de compilação.
const corAlien = `  if(m<1.5){ vec3 hq=cabeca(p); vec3 hr=hq; hr.xy=R(.7)*hr.xy; hr.yz=R(.5)*hr.yz; float ma=ns(hr*2.6)*.5+ns(hr*5.7+4.)*.3+ns(hr*13.+9.)*.2; vec3 pele=mix(vec3(.13,.33,.12),vec3(.34,.62,.22),smoothstep(.1,.9,ma)); pele=mix(pele,vec3(.09,.25,.14),smoothstep(.35,1.25,hq.y)*.7);
    pele*=1.-.55*smoothstep(.5,.28,length((vec3(abs(hq.x),hq.yz)-vec3(.43,-.06,.86))*vec3(.8,1.15,1.)))*.8; n=normalize(n+.05*(ns(hr*24.)-.5)+.05*(ns(hr.zxy*41.)-.5));
    c=pele*luz*ao*1.25; c+=vec3(.12,.4,.07)*pow(1.-abs(dot(n,-rd)),2.)*.35; c+=(az*pow(max(dot(rf,La),0.),18.)+cb*pow(max(dot(rf,Lc),0.),12.))*.42*ao; c+=mix(az,cb,step(0.,n.x))*fr*.55; }
  else if(m<2.5){ vec3 hq=cabeca(p), e=olho(hq); vec2 k=e.xy/vec2(.35,.225); vec2 g=vec2(uOl.x*sign(hq.x),uOl.y)*vec2(.42,.36)+vec2(-.02,0.);
    float d=length((k-g)*vec2(1.5,1.)); float ir=smoothstep(.62,.5,d); float an=atan(k.y-g.y,(k.x-g.x)*1.5);
    c=vec3(.004,.008,.008); vec3 ic=mix(vec3(.95,.62,.12),vec3(.16,.95,.25),smoothstep(.22,.58,d))*(.55+.45*ns(vec3(cos(an)*7.,sin(an)*7.,d*5.)));
    c=mix(c,ic*1.05,ir); float pu=.27-.05*uOl.w; c=mix(c,vec3(.0),smoothstep(pu,pu-.08,d)); c+=amb(rf)*(.3+.7*fr); c+=vec3(1.2)*smoothstep(.17,.1,length((k-g-vec2(-.18*sign(hq.x),.3))*vec2(1.2,1.)));
    float ld=mix(1.35,-1.4,uOl.z); float lb=smoothstep(ld-.05,ld+.05,k.y+k.x*k.x*.12); c=mix(c,vec3(.16,.36,.13)*luz*1.1,lb); }
  else if(m<3.5){ float fa=smoothstep(.02,.0,abs(abs(p.x)-.34)-.015)*step(p.y,-1.9); c=vec3(.05,.065,.085)*luz*ao*2.3; c+=vec3(.9,.45,.12)*fa*(da*.4+dc*.5+.05)*ao;
    c*=.9+.12*step(.5,fract((p.x+p.y)*22.)); c+=(az*pow(max(dot(rf,La),0.),10.)+cb*pow(max(dot(rf,Lc),0.),10.))*.13; c+=mix(az,cb,step(0.,n.x))*fr*.6; float em=smoothstep(.13,.12,length(p.xy-vec2(.42,-2.35))); 
    float gl=length(p.xy-vec2(.42,-2.35)); c=mix(c,vec3(.02,.05,.06),em); c+=vec3(.1,.95,.12)*(smoothstep(.012,.0,abs(gl-.075))+smoothstep(.01,.0,abs(p.y+2.35+.3*(p.x-.42)))*step(gl,.12))*step(0.,n.z)*.8; }
  else if(m<4.5){ c=vec3(.12,.1,.085)*luz*ao*1.9+(az*pow(max(dot(rf,La),0.),14.)+cb*pow(max(dot(rf,Lc),0.),14.))*.25+mix(az,cb,step(0.,n.x))*fr*.45; }
  else if(m<5.5||(m>6.5&&m<7.5)){ vec3 b=m<5.5?vec3(.55,.36,.18):vec3(.07,.08,.095); c=b*luz*ao*.8+amb(rf)*(m<5.5?.75:.25)+mix(az,cb,step(0.,n.x))*fr*.4; if(m>6.5) c+=vec3(1.,.12,.04)*(.12+.5*uEx.y)*smoothstep(-3.3,-3.,p.y); }
  else if(m<6.5){ float pl=.5+.5*sin(uT*5.); c=vec3(.7,.03,.02)*(luz*.7+.35+.3*pl)+vec3(1.,.25,.06)*(uEx.y*2.4+.25*pl)*pow(max(dot(n,-rd),0.),2.)+amb(rf)*.5; }
`;
const cabeca = `vec3 cabeca(vec3 p){ p.y+=1.; p.xy=R(uCab.z)*p.xy; p.yz=R(uCab.y)*p.yz; p.xz=R(uCab.x)*p.xz; p.y-=1.; return p; }
vec3 olho(vec3 h){ h.x=abs(h.x); h-=vec3(.41,-.06,.6); h.xz=R(-.48)*h.xz; h.xy=R(-.42)*h.xy; return h; }
vec2 mCab(vec3 p){
  vec3 h=cabeca(p); vec3 a=vec3(abs(h.x),h.yz);
  float d=el(h-vec3(0,.42,-.06),vec3(.96,.9,1.02)); d=smin(d,el(h-vec3(0,-.42,.16),vec3(.5,.62,.52)),.55);
  d=smin(d,el(a-vec3(.42,.27,.72),vec3(.3,.05,.08)),.34);                     // arcada
  d=smin(d,el(a-vec3(.34,-.42,.44),vec3(.2,.17,.18)),.2);                      // maçãs do rosto
  vec3 e=olho(h); float w=1.+uOl.w*.16; vec3 re=vec3(.35,.225*w,.2);
  d=-smin(-d,el(e,re*1.12),.07);
  d=smin(d,el(h-vec3(0,-.42,.7),vec3(.075,.1,.07)),.12);
  d=max(d,-(length((a-vec3(.035,-.475,.775))*vec3(1.,.8,1.))-.018));
  vec3 b=h-vec3(0,-.72,.6); b.y-=b.x*b.x*(1.3*uEx.w)-.02*uEx.w; d=-smin(-d,el(b,vec3(.2+.04*uEx.w,.017+.02*uOl.w,.16)),.03);
  vec2 r=vec2(d,1.); r=mi(r,vec2(el(e,re),2.));
  return r;
}
`;
const partes = [
  { forma: cabeca + `vec2 mapa(vec3 p){
  vec2 r=mCab(p);
  float t=cap(p,vec3(0,-.85,-.08),vec3(0,-1.7,-.1),.2,.25); r.x=r.y<1.5?smin(r.x,t,.14):min(r.x,t);
  r=mi(r,vec2(tor(p-vec3(0,-1.62,-.08),.42,.12),5.));
  float s=smin(el(p-vec3(0,-2.75,-.1),vec3(.98,1.15,.62)),cap(p,vec3(-.72,-2.08,-.08),vec3(.72,-2.08,-.08),.33,.33),.3);
  const vec3 C2=vec3(1.38,-2.78,.42), M2=vec3(1.02,-2.86,1.12);           // braço esquerdo: segura o manche
  s=smin(s,cap(p,vec3(-.88,-2.1,-.05),uCo,.27,.21),.12); s=smin(s,cap(p,uCo,uMao,.2,.15),.06);
  s=smin(s,cap(p,vec3(.88,-2.1,-.05),C2,.27,.21),.12); s=smin(s,cap(p,C2,M2,.2,.15),.06);
  r=mi(r,vec2(s,3.)); vec3 d1=normalize(uMao-uCo), d2=normalize(M2-C2), e1=p-uMao, e2=p-M2; bool esq=length(e2)<length(e1); // uma só mão no código, espelhada
  vec3 dir=esq?d2:d1, m0=esq?e2:e1; float pt=esq?0.:uEx.x, fc=esq?1.:uEx.y*0.;
  r=mi(r,vec2(length(vec2(length(m0+dir*.03-dir*dot(m0,dir))-.17,dot(m0,dir)+.02))-.05,5.));
  vec3 up=normalize(cross(dir,vec3(.3,.1,1.))), si=cross(dir,up)*(esq?-1.:1.), m=m0-dir*.18; if(esq) up=-up; if(up.y<0.) up=-up;
  float g=el(m,vec3(.185)); g=smin(g,cap(m,up*.09,up*.1+dir*mix(.22,.62,pt)-up*fc*.05,.07,.052),.05);
  for(int i=0;i<2;i++){ vec3 b=up*(-.01-.1*float(i))+si*.03; g=smin(g,cap(m,b,b+dir*mix(.24,.14,pt)+si*.12*pt,.068,.06),.04); }
  g=smin(g,cap(m,si*.1,si*.2+dir*.14+up*.05,.06,.05),.05); r=mi(r,vec2(g,4.));
  r=mi(r,vec2(cap(p,vec3(.86,-3.7,1.36),vec3(.93,-2.72,1.34),.085,.075),7.)); r=mi(r,vec2(length(p-vec3(.935,-2.64,1.34))-.115,6.));
  vec3 q=p-vec3(-1.95,-3.28,.75); float ba=max(length(q.xz)-.56,abs(q.y)-.2)-.05; r=mi(r,vec2(ba,7.)); r=mi(r,vec2(tor(q-vec3(0,.25,0),.44,.05),5.));
  r=mi(r,vec2(max(el(q-vec3(0,.2-.16*uEx.y,0),vec3(.37,.3,.37)),-q.y),6.));
  return r;
}`, brilho: '', cor: corAlien },
  { forma: cabeca + `vec2 mapa(vec3 p){
  vec2 r=mCab(p);
  float t=cap(p,vec3(0,-.85,-.08),vec3(0,-1.7,-.1),.2,.25); r.x=r.y<1.5?smin(r.x,t,.14):min(r.x,t);
  r=mi(r,vec2(tor(p-vec3(0,-1.62,-.08),.42,.12),5.));
  float s=smin(el(p-vec3(0,-2.75,-.1),vec3(.98,1.15,.62)),cap(p,vec3(-.72,-2.08,-.08),vec3(.72,-2.08,-.08),.33,.33),.3);
  return mi(r,vec2(s,3.));
}`, brilho: '', cor: corAlien },
  { forma: `vec2 mapa(vec3 p){  p.xy=R(uGi.y)*p.xy; p.yz=R(.24)*p.yz; vec3 q=p; q.xz=R(uT*.8)*q.xz;
    float d=el(p,vec3(1.5,.26,1.5)); d=smin(d,el(p-vec3(0,.16,0),vec3(.82,.3,.82)),.25); d=smin(d,el(p-vec3(0,-.2,0),vec3(.62,.17,.62)),.16);
    d=min(d,tor(p-vec3(0,.0,0),1.47,.035)); d-=.006*smoothstep(.96,1.,cos(atan(q.z,q.x)*18.))*step(.8,length(p.xz));
    return mi(vec2(d,8.),vec2(el(p-vec3(0,.34,0),vec3(.5,.42,.5)),9.));  }`, brilho: `{ vec3 z=ro+rd*(9./-rd.z*1.); vec2 q=z.xy; q=R(-uGi.y)*q; float y=-q.y-.22; float w=.3+y*.42; // feixe
    float b=y>0.?smoothstep(w,w*.35,abs(q.x))*exp(-y*.55)*(.75+.25*sin(y*16.-uT*9.)):0.; b*=uGi.z*smoothstep(0.,.35,y); ex=vec4(vec3(.45,1.,.55)*b*.55,b*.32); 
    ex+=vec4(vec3(.3,.7,1.)*exp(-length(q*vec2(.62,1.5))*2.4)*.35,0.); }`, cor: `  if(m<8.5){ vec3 q=p; q.xy=R(uGi.y)*q.xy; q.yz=R(.24)*q.yz; float a=atan(q.z,q.x), rr=length(q.xz); c=vec3(.32,.36,.4)*luz*ao*.75+amb(rf)*.7; c*=.86+.14*step(.08,abs(fract(a*2.865+uT*.36)-.5)); c+=mix(az,cb,step(0.,n.x))*fr*.5;
    float li=smoothstep(.17,.06,length(vec2((fract(a*1.9099+uT*.25)-.5)*1.3,(rr-1.24)*3.2)))*step(0.,.2); c+=mix(vec3(.2,1.,.3),vec3(1.,.6,.2),step(.5,fract(floor(a*1.9099+uT*.25)*.5)))*li*1.7; c+=vec3(.35,1.,.45)*uGi.z*smoothstep(-.2,-.36,q.y); }
  else { c=vec3(.02,.07,.06)+amb(rf)*.9+vec3(.2,1.,.4)*fr*.6+vec3(.06,.3,.1)*max(dot(n,-rd),0.); }
` },
  { forma: `vec2 mapa(vec3 p){  p.xz=R(uGi.x)*p.xz; p.yz=R(uGi.y)*p.yz; vec3 a=vec3(p.xy,abs(p.z));
    float d=cap(p,vec3(-1.25,0,0),vec3(1.5,-.02,0),.27,.05); d=smin(d,el(p-vec3(-.1,.17,0),vec3(.55,.2,.2)),.14);
    vec3 w=a-vec3(-.55-.55*a.z,-.04,.72); d=smin(d,max(max(abs(w.y)-.028,abs(w.z)-.62),abs(w.x)-.36+.22*a.z),.09);
    float mo=cap(a,vec3(-1.35,-.02,.5),vec3(-.35,-.02,.5),.135,.1); d=min(d,mo);
    d=min(d,max(max(abs(p.z)-.02,abs(p.x+1.05+.5*p.y)-.24),abs(p.y-.36)-.3));
    vec2 r=vec2(d,10.); r=mi(r,vec2(el(p-vec3(.42,.17,0),vec3(.34,.11,.13)),9.)); return mi(r,vec2(length((a-vec3(-1.47,-.02,.5))*vec3(1.6,1.,1.))-.115,11.));  }`, brilho: `{ vec3 z=ro+rd*(9./-rd.z); vec2 q=z.xy; q=R(0.)*q; float sx=cos(uGi.x); float x=-(q.x*sign(sx))-1.42*abs(sx); float y=abs(q.y+.02);
    float b=x>0.?exp(-x*.95)*exp(-pow(y/(.13+x*.05),2.))*(.8+.2*sin(x*22.-uT*50.)):0.; ex=vec4(mix(vec3(.5,.85,1.),vec3(1.,.5,.15),clamp(x*.6,0.,1.))*b*1.4,b*.4); }`, cor: `  if(m<9.5){ c=vec3(.02,.07,.06)+amb(rf)*.9+vec3(.2,1.,.4)*fr*.6+vec3(.06,.3,.1)*max(dot(n,-rd),0.); }
  else if(m<10.5){ c=vec3(.3,.33,.37)*luz*ao*.9+amb(rf)*.45+mix(az,cb,step(0.,n.x))*fr*.5; vec3 q=p; q.xz=R(uGi.x)*q.xz; c*=.8+.2*step(.06,abs(fract(q.x*2.6)-.5)); c+=vec3(.05,.8,.1)*smoothstep(.035,.02,abs(q.x-.05))*.6; }
  else c=vec3(1.,.8,.55)*2.2;
` },
];
const ator = (p, modo) => `#version 300 es
precision highp float; precision highp sampler3D;
out vec4 o;
uniform vec4 uV;            // retângulo em px: x, y, largura, altura
uniform vec3 uQ;            // enquadramento: centro xy e meia altura
uniform float uT; uniform sampler3D uRd; const int uMd=${modo};
uniform vec3 uCab;          // cabeça: giro, inclinação, rolagem
uniform vec4 uOl;           // olhar xy, pálpebra, arregalar
uniform vec3 uCo; uniform vec3 uMao;  // cotovelo e mão
uniform vec4 uEx;           // apontar, botão, luz do disparo, sorriso
uniform vec2 uGl;           // glitch: força, semente
uniform vec3 uGi;           // OVNI/nave: giro, inclinação, feixe
#define PI 3.14159265
mat2 R(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float ns(vec3 x){ vec3 i=floor(x),f=x-i; f=f*f*(3.-2.*f); return textureLod(uRd,(i+f+.5)/32.,0.).r; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float el(vec3 p,vec3 r){ float k0=length(p/r),k1=length(p/(r*r)); return k0*(k0-1.)/k1; }
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){ vec3 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(r1,r2,h); }
float tor(vec3 p,float r,float t){ return length(vec2(length(p.xz)-r,p.y))-t; }
vec2 mi(vec2 a,vec2 b){ return a.x<b.x?a:b; }

${p.forma}
vec4 nor(vec3 p){ vec3 n=vec3(0.); // xyz: normal; w: oclusão
  for(int i=0;i<4;i++){ vec3 e=vec3(i==0||i==3?1.:-1.,i==2||i==3?1.:-1.,i==1||i==3?1.:-1.); n+=e*mapa(p+e*.0025).x; } n=normalize(n);
  float a=0.,w=1.; for(int i=1;i<3;i++){ float d=.09*float(i); a+=w*(d-mapa(p+n*d).x)/d; w*=.6; } return vec4(n,clamp(1.-.42*a,0.,1.)); }
vec3 amb(vec3 r){ // cabine refletida: azul à esquerda, cobre à direita
  vec3 c=vec3(.012,.018,.026)+vec3(.2,.55,.8)*smoothstep(.35,.95,-r.x*.9+r.y*.35)*.8+vec3(1.,.5,.15)*smoothstep(.45,.98,r.x*.92+r.y*.3)*.9;
  c+=vec3(.7,.85,1.)*smoothstep(.93,.99,dot(r,normalize(vec3(-.45,.62,.64)))); return c+vec3(1.,.6,.25)*uEx.z*smoothstep(.2,1.,-r.x)*1.2; }

vec4 cena(vec2 f){
  vec2 uv=(f-uV.xy-.5*uV.zw)/uV.w*2.; vec3 ro=vec3(uQ.xy,9.), rd=normalize(vec3(uv*uQ.z,-9.));
  float t=5.2,mn=1e3; vec2 h=vec2(0.); bool ok=false; int N=uMd<2?64:44;
  for(int i=0;i<N;i++){ h=mapa(ro+rd*t); mn=min(mn,h.x); if(h.x<.0025){ ok=true; break; } t+=h.x*.86; if(t>12.) break; }
  float px=uQ.z*2./uV.w; vec4 ex=vec4(0.);
  ${p.brilho}
  if(!ok){ float a=smoothstep(px*.9,0.,mn)*.6; return vec4(ex.rgb,max(ex.a,0.))+vec4(vec3(.02,.03,.04)*a,a*(1.-ex.a)); }
  vec3 p=ro+rd*t; vec4 no=nor(p); vec3 n=no.xyz, rf=reflect(rd,n); float m=h.y;
  vec3 La=normalize(vec3(-.75,.42,.62)), Lc=normalize(vec3(.85,.35,-.25)), Lt=normalize(vec3(-.2,.9,.45));
  float da=max(dot(n,La),0.), dc=max(dot(n,Lc)*.75+.25,0.), dt=max(dot(n,Lt),0.), fr=pow(1.-max(dot(n,-rd),0.),3.);
  float ao=no.w;
  vec3 az=vec3(.32,.68,1.), cb=vec3(1.,.52,.17), c;
  vec3 luz=az*da*.95+cb*dc*dc*.95+vec3(.55,.6,.55)*dt*.38+vec3(.03,.045,.06);
  luz+=vec3(1.,.58,.22)*uEx.z*(max(dot(n,normalize(vec3(-.8,.1,.35))),0.)*1.7+.12);
${p.cor}  c=1.-exp(-c*1.55); return vec4(c+ex.rgb*.4,1.);
}
uniform vec2 uCn;            // canal deslocado (glitch) em px
void main(){
  vec2 f=gl_FragCoord.xy, q=(f-uV.xy)/uV.zw; float k=1.;
  if(uGl.x>.01){ float li=floor(q.y*26.), a=h1(li+floor(uT*18.)*7.+uGl.y); f.x+=(a>.62?(a-.8)*2.4:0.)*uGl.x*uV.w*.16+uCn.x*(1.+a);
    k=step(uGl.x*.55*h1(floor(uT*14.)+li*.7+3.),h1(li*3.+floor(uT*22.)))*(.86+.22*sin(gl_FragCoord.y*1.7)); }
  o=cena(f)*k;
  if(uMd==1) o*=smoothstep(0.,.16,q.y); if(uMd>1) o*=smoothstep(0.,.1,q.x)*smoothstep(1.,.9,q.x)*smoothstep(0.,.16,q.y);
}`;
export const ATORES = partes.map(ator);
