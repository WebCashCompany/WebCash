// Cena dividida em programas pequenos, combinados por blending.
// No Windows o Chrome traduz GLSL para DirectX: programas grandes levam dezenas de
// segundos para compilar e derrubam a placa. Mantenha cada um curto.
export const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1., 0., 1.); }`;

const BASE = `#version 300 es
precision highp float; precision highp sampler3D;
out vec4 o;
uniform vec2 uR; uniform float uT; uniform mat3 uM; uniform float uF; uniform vec2 uSh;
uniform vec3 uO;                     // estrela relativa à câmera
uniform vec4 uW;                     // letreiro: centro xy, meia largura, visível
uniform vec3 uG;                     // globo da logo: centro e raio
uniform vec2 uL; uniform float uFl; uniform float uWarp; uniform float uFill;
uniform sampler3D uRd;               // ruído pré-calculado
float h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float ns(vec3 x){ vec3 i=floor(x),f=x-i; f=f*f*(3.-2.*f); return textureLod(uRd,(i+f+.5)/32.,0.).r; }
float fb(vec3 p){ return ns(p)*.5+ns(p*2.03+7.1)*.25+ns(p*4.121+21.5)*.125+ns(p*8.366+50.8)*.0625+ns(p*16.98+110.)*.03125; }
float rg1(vec3 p){ return 1.-abs(2.*ns(p)-1.); }
float rg(vec3 p){ return rg1(p)*.5+rg1(p*2.1+3.7)*.25+rg1(p*4.41+11.47)*.125+rg1(p*9.261+27.8)*.0625; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
vec3 duo(float x){ return mix(vec3(.16,.62,.95),vec3(1.,.56,.17),smoothstep(-1.,1.,x)); }
float gs2(float x){ return x*x; }
float gs(float x){ return exp(-x*x); }
vec2 UV(){ return (gl_FragCoord.xy*2.-uR)/uR.y; }
vec3 tom(vec3 c,vec2 uv){ c=1.-exp(-max(c,0.)*1.55); c*=1.-.22*dot(uv*.6,uv*.6); return c+(h2(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.; }
`;

// céu: estrelas, nebulosa, órbitas e halo da marca
export const CEU = BASE + `
uniform float uOrb; uniform float uOr[9];
vec3 camada(vec3 d,float s,float k){ vec3 g=d*s,id=floor(g); float r=h3(id+k); if(r<.972) return vec3(0.);
  vec3 pt=id+.5+.3*(vec3(h3(id+1.7),h3(id+2.3),h3(id+3.1))-.5); float q=length(cross(d,normalize(pt)))*s, b=(r-.972)/.028;
  return mix(vec3(.72,.88,1.),vec3(1.,.86,.68),h3(id+5.3))*smoothstep(.16,.0,q)*(.25+b*b*.9)*(.8+.2*sin(uT*(1.+r)+r*400.)); }
void main(){
  vec2 uv=UV(); vec3 rd=normalize(uM*vec3(uv-uSh,uF));
  float n=fb(rd*2.3+3.), n2=fb(rd*3.1+9.+n), l=smoothstep(-.7,.7,dot(rd,uM[0])+.25*(n-.5)), n3=smoothstep(.45,.85,n2);
  vec3 col=camada(rd,70.,0.)+camada(rd,140.,19.);
  col+=mix(vec3(.012,.075,.12),vec3(.13,.05,.012),l)*smoothstep(.38,.82,n)*1.15+mix(vec3(.02,.05,.09),vec3(.1,.055,.02),1.-l)*n3*n3;
  col*=1.-.6*uWarp;
  float to=uO.y/(abs(rd.y)>1e-4?rd.y:1e-4); vec3 p=rd*to-uO; float r=length(p.xz), w=max(fwidth(r),1e-4), ln=0.;
  for(int i=0;i<9;i++) ln+=smoothstep(1.5,.4,abs(r-uOr[i])/w)*(i==8?.4:1.);
  if(to>0.) col+=mix(vec3(.2,.5,.68),vec3(.85,.5,.2),smoothstep(-20.,20.,dot(p,uM[0])))*ln*uOrb*smoothstep(210.,40.,to)*smoothstep(6.,.6,w);
  if(uW.w>.5) col+=mix(duo((uv.x-uW.x)*.8)*.55,vec3(.02,.5,.08),.45)*exp(-length((uv-uW.xy)*vec2(.55,1.))/uW.z*3.4)*.6*uFl;
  o=vec4(tom(col,uv),1.);
}`;

// cometas (blending "screen")
export const COMETA = BASE + `
uniform vec4 uCo; uniform vec2 uCi;
void main(){ vec2 uv=UV(), q=uv-uCo.xy, dr=vec2(cos(uCo.z),sin(uCo.z)); float x=-dot(q,dr), y=abs(dot(q,vec2(-dr.y,dr.x))), tl=uCi.x, sz=uCi.y;
  float c=x>0.?exp(-x/tl*3.2)*gs(y/(sz*(.35+x*1.6))):0.; c*=.75+.5*ns(vec3(x*30.-uT*9.,y*120.,uCo.z*9.));
  o=vec4(tom((mix(vec3(.55,.85,1.),vec3(1.,.62,.28),clamp(x/tl*1.5,0.,1.))*c+vec3(1.,.97,.9)*exp(-dot(q,q)/(sz*sz)*1.4)*1.8)*uCo.w,uv),1.); }`;

// dobra espacial (screen)
export const DOBRA = BASE + `
float faixa(float a,float r,float f){ float A=a*(1.+f*.7)+f*31., id=floor(A), h=h2(vec2(id,f)), v=fract(h*7.+.077/max(r,.02)+uT*(1.6+h*2.)*uWarp);
  return smoothstep(.5,.05,abs(fract(A)-.5)*mix(3.,1.,min(r,1.)))*smoothstep(.55,1.,v)*step(.35,h); }
void main(){ vec2 uv=UV(), q=uv-uW.xy; float r=length(q), an=atan(q.y,q.x), a=an*22.; float s=(faixa(a,r,0.)+faixa(a,r,1.)+faixa(a,r,2.))*smoothstep(.03,.6,r);
  o=vec4(tom(mix(vec3(.5,.8,1.),vec3(1.,.72,.38),.5+.5*sin(an*5.))*s*uWarp*1.2+duo((uv.x-uW.x)*.8)*exp(-r*4.)*uWarp*.6,uv),1.); }`;

// feixes de luz que saem das letras (screen); uE é o planeta do horizonte
export const FEIXES = BASE + `
uniform float uTA; uniform float uRay; uniform vec4 uE; uniform sampler2D uTx;
void main(){ vec2 uv=UV(), st=(uL-uv)/24.*.94, q=uv+st*h2(gl_FragCoord.xy); float s=0.,wt=1.;
  for(int i=0;i<24;i++){ vec2 t=(q-uW.xy)/uW.z; float a=textureLod(uTx,vec2(t.x*.5+.5,.5-t.y*.5/uTA),float(i)*.11+1.).r;
    vec3 r=normalize(uM*vec3(q-uSh,uF)); float b=dot(uE.xyz,r), v=uE.w>0.?smoothstep(-.02,.03,(length(uE.xyz-r*b)-uE.w)/uE.w*8.):1.; s+=a*v*wt; wt*=.938; q+=st; }
  s/=8.9; vec3 d=duo((uv.x-uW.x)*.8); o=vec4(tom(mix(mix(d*.62,vec3(.03,.6,.08),.3),mix(d,vec3(1.),.62),clamp(s*1.05,0.,1.))*s*uRay*uFl,uv),1.); }`;

// a marca: nome em relevo e globo de arame
export const MARCA = BASE + `
uniform float uTA; uniform sampler2D uTx;
float word(vec2 q,float l){ vec2 t=(q-uW.xy)/uW.z; return textureLod(uTx,vec2(t.x*.5+.5,.5-t.y*.5/uTA),l).r; }
float brilho(vec2 q){ q=abs(q); return smoothstep(1.,.8,sqrt(q.x)+sqrt(q.y))+.35*exp(-dot(q,q)*9.); }
vec4 globo(vec2 q){                          // globo de arame, anel e brilhos da marca
  float w=2.2/(uR.y*max(uG.z,.002)); vec4 o4=vec4(0.); float r=length(q), lx=smoothstep(-1.,1.,q.x); vec3 lin=mix(vec3(.62,.74,.74),vec3(1.,.72,.42),lx);
  vec3 n=normalize(vec3(.17,.95,.27)); float z=-(n.x*q.x+n.y*q.y)/n.z; float rr=length(vec3(q,z)); 
  vec2 gd=vec2(q.x-z*n.x/n.z,q.y-z*n.y/n.z)/max(rr,.01); float d=abs(rr-1.42)/max(length(gd),.05);
  float an=smoothstep(.036+w,.036-w*.5,d); vec3 ac=mix(vec3(.16,.62,.5),vec3(1.1,.62,.2),lx)*(.8+.9*smoothstep(.034,.0,d));
  if(z<=0.) o4=vec4(ac*.7,an);
  if(r<1.+w){ float c=smoothstep(1.+w,1.-w,r); vec3 s=vec3(q,sqrt(max(1.-r*r,0.)));
    vec3 b=mix(vec3(.012,.07,.105),vec3(.17,.07,.018),smoothstep(-.7,.8,q.x+q.y*.3)); b=mix(b,vec3(.01,.16,.035),smoothstep(-.2,-1.,q.y)*.8); b*=.45+.75*s.z; float ln=0.;
    for(int k=0;k<2;k++){ vec3 m=k==0?s:vec3(s.xy,-s.z); m.yz=rot(.42)*m.yz; m.xz=rot(uT*.16)*m.xz;
      float la=asin(clamp(m.y,-1.,1.)), lo=atan(m.z,m.x), cl=max(cos(la),.08), lw=.016+w*.5;
      float a=abs(fract(lo*2.8648)-.5)/2.8648*cl, e=abs(fract(la*3.183+.5)-.5)/3.183; float f=max(s.z,.12);
      float v=max(smoothstep(lw*1.6,lw*.5,a*mix(1.,f,.5)),smoothstep(lw*1.6,lw*.5,e*mix(1.,f,.5))); ln=max(ln,v*(k==0?1.:.22)); }
    b=mix(b,lin*mix(1.,.75,1.-s.z),ln*.9); b+=lin*pow(1.-s.z,3.)*.5; o4=mix(o4,vec4(b,1.),c); }
  if(z>0.) o4=mix(o4,vec4(ac,1.),an);
  float p1=brilho((q-vec2(1.12,.82))/(.24+.03*sin(uT*2.1))), p2=brilho((q-vec2(1.36,.5))/(.17+.03*sin(uT*2.7+1.)));
  float pp=clamp(p1+p2,0.,1.); o4=mix(o4,vec4(1.5,.95,.42,1.),pp); return o4; }
void main(){ vec2 uv=UV(), lq=(uv-uW.xy)/uW.z, d=vec2(.006,-.007)*uW.z*2.; float t=word(uv,0.), e1=t-word(uv+d,1.), e2=t-word(uv-d,1.);
  vec3 c=mix(vec3(.0,.42,.02),vec3(.05,.95,.07),smoothstep(-.17,.16,lq.y)); c+=max(e1,0.)*vec3(-.02,-.2,-.02)+max(e2,0.)*mix(vec3(.25,.9,.5),vec3(1.2,1.1,.3),smoothstep(-.8,.8,lq.x));
  c*=min(uFl,1.8)*1.25; vec4 g=globo((uv-uG.xy)/uG.z); g.rgb*=min(uFl,1.8)*1.2; float a=max(t,g.a); o=vec4(tom(mix(c,g.rgb,g.a*(1.-t)),uv)*a,a); }`;

// torpedo e impacto (screen)
export const EFEITO = BASE + `
uniform vec4 uTp; uniform vec2 uImp;
void main(){ vec2 uv=UV(); vec3 col=vec3(0.);
  vec2 q=uv-uTp.xy, u=normalize(uTp.xy-vec2(uW.x*.2,-1.3)); float x=dot(q,-u), y=abs(dot(q,vec2(-u.y,u.x))), z=max(uTp.z,.001);
  float tr=x>0.?exp(-x*2.2)*gs(y/(z*(.5+x*1.4))):0.; tr*=.8+.4*ns(vec3(x*18.+uT*30.,y*90.,1.));
  col+=(mix(vec3(1.,.8,.4),vec3(1.,.32,.06),clamp(x*1.3,0.,1.))*tr*1.5+vec3(1.,.95,.8)*exp(-dot(q,q)/(z*z))*3.+vec3(1.,.5,.15)*exp(-length(q)/z*.5)*.5)*uTp.w;
  vec2 k=uv-uW.xy; float r=length(k*vec2(1.,1.25)), an=gs((r-uImp.y)/(.05+uImp.y*.22))*(.7+.6*fb(vec3(normalize(k+1e-4)*5.,uT)));
  col+=duo(k.x*.8)*an*uImp.x*1.8+vec3(1.,.9,.74)*uImp.x*uImp.x*3.2*exp(-uImp.y*1.3); o=vec4(tom(col,uv),1.); }`;

// anel com o nome do negócio, desenhado depois do planeta uE
export const ANEL = BASE + `
uniform vec4 uE; uniform vec3 uC; uniform float uRing; uniform sampler2D uNm;
void main(){ vec2 uv=UV(); vec3 rd=normalize(uM*vec3(uv-uSh,uF)), c=uE.xyz, N=normalize(normalize(vec3(.22,1.,.12))+uM[2]*-.32); float r0=uE.w, dn=dot(rd,N), t=dot(c,N)/(abs(dn)>1e-5?dn:1e-5);
  vec3 q=rd*t-c; float rr=length(q)/r0, v=(rr-1.34)/.46; if(t<=0.||v<=0.||v>=1.) discard;
  float b=dot(c,rd), d=length(c-rd*b); if(d<r0&&t>b-sqrt(r0*r0-d*d)) discard;
  vec3 bx=normalize(cross(N,uM[2])), bz=cross(bx,N); float u=atan(dot(q,bx),dot(q,bz))/6.28318, a=textureLod(uNm,vec2(fract(u+uT*.012),v),0.).r;
  vec3 ld=normalize(uO-c); float k=dot(-ld,q), sh=(k>0.&&length(q+ld*k)<r0)?.18:1., ed=smoothstep(0.,.02,v)*smoothstep(1.,.98,v), al=clamp((a*.95+.1*ed+.4*(smoothstep(.03,.0,v)+smoothstep(.97,1.,v)))*uRing,0.,1.);
  o=vec4(tom(mix(uC,vec3(1.),.45)*mix(.75,1.,a)*sh,uv)*al,al); }`;

// corpos: um programa por superfície
const corpo = (superficie, relevo, extra) => BASE + `
uniform vec4 uE; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform vec4 uU; uniform float uGi; uniform float uTi;
vec3 al,em; float sp;
vec3 spin(vec3 n){ n.xy=rot(uTi)*n.xy; n.xz=rot(uGi)*n.xz; return n; }
${relevo ? `float relief(vec3 m){ return ${relevo}; }` : ''}
void surf(vec3 m){ vec3 A=uA,B=uB,C=uC; em=vec3(0.); sp=0.; float lat=asin(clamp(m.y,-1.,1.)), lon=atan(m.z,m.x);
${superficie}
}
void main(){ vec2 uv=UV(); vec3 rd=normalize(uM*vec3(uv-uSh,uF)); float px=2./(uR.y*uF), b=dot(uE.xyz,rd); if(b<=0.) discard;
  float d=length(uE.xyz-rd*b), cov=clamp((uE.w-d)/(b*px)+.5,0.,1.), h=max(d-uE.w,0.)/uE.w; vec3 ld=normalize(uO-uE.xyz), n=normalize(rd*b-uE.xyz), c=vec3(0.), gl;
  ${extra.brilho}
  if(cov>0.){ n=normalize(rd*(b-sqrt(max(uE.w*uE.w-d*d,0.)))-uE.xyz); vec3 m=spin(n); surf(m); float nl=dot(n,ld), nv=max(dot(n,-rd),0.);
    ${relevo ? 'float bm=(relief(m)-relief(normalize(m+spin(ld)*.02)))*7.;' : 'const float bm=0.;'}
    float df=clamp(smoothstep(-.12,1.,nl)*(1.+clamp(bm,-.7,.9)),0.,2.), fr=1.-nv;
    ${extra.luz} }
  vec3 G=tom(gl,uv)*(1.-cov); float ga=max(G.r,max(G.g,G.b)); o=vec4(G+tom(c,uv)*cov,clamp(cov+ga,0.,1.)); }`;
const PLANETA = {
  brilho: 'gl=uC*exp(-h*11.)*smoothstep(-.35,.8,dot(n,ld))*.38;',
  luz: `float e=pow(max(dot(reflect(rd,n),ld),0.),70.)*.45*step(0.,nl); c=al*(df*1.25+.018+uFill*.75*nv)+em*mix(1.,.55,clamp(nl,0.,1.))+sp*e+uC*pow(fr,3.2)*smoothstep(-.3,.7,nl)*.9;`,
};
const HORIZONTE = {
  brilho: 'vec3 D=duo((uv.x-uW.x)*.8); float fx=gs((uv.x-uL.x*.5)*.75); gl=D*exp(-h*75.)*.9*uFl*fx;',
  luz: 'c=al*(df*1.25+.018)+em+(D*.9+.12)*pow(fr,7.)*1.3*uFl*fx;',
};
export const LUA = corpo('  al=mix(vec3(.5),C,.45)*(.55+fb(m*4.+uU.x)*.8);', '', { brilho: 'gl=vec3(0.);', luz: 'c=al*(smoothstep(-.1,1.,nl)*1.2+.05)+uC*pow(fr,3.)*.4;' });
export const CORPOS = [
  // horizonte
  corpo(`    float c=fb(m*7.); al=mix(A,B,smoothstep(.42,.62,c));
    vec3 g=m*150.; vec3 id=floor(g); float r=h3(id);
    float d=length(fract(g)-.5); vec3 cz=mix(vec3(1.,.62,.22),vec3(.35,.8,1.),step(.72,h3(id+3.)));
    float land=smoothstep(.5,.66,fb(m*7.))*smoothstep(.4,.7,ns(m*34.));
    em=cz*land*step(.62,r)*smoothstep(.42,.0,d)*(1.1+.5*sin(uT*1.3+r*90.));
    float v=1.-abs(2.*ns(m*22.)-1.); em+=vec3(1.,.5,.15)*.14*pow(v,14.)*land;`, '', HORIZONTE),
  // WebGym
  corpo(`    float r=rg(m*2.4+fb(m*2.)*1.2); al=mix(A,B,smoothstep(.45,.85,r));
    float v=pow(1.-abs(2.*ns(m*4.2+fb(m*3.))-1.),16.);
    em=C*v*(.55+.9*pow(.5+.5*sin(m.y*7.+m.x*4.-uT*1.6),4.)); sp=.5;`, 'rg(m*2.4+fb(m*2.)*1.2)*.9', PLANETA),
  // David Barber, gestão
  corpo(`    float u=fract(lon*.6366*1.+lat*1.15); float w=.012;
    float r=smoothstep(0.,w,u)-smoothstep(.25,.25+w,u), b=smoothstep(.5,.5+w,u)-smoothstep(.75,.75+w,u);
    al=vec3(.86,.88,.9); al=mix(al,A,r); al=mix(al,B,b);
    float cap=smoothstep(1.02,1.05,abs(lat)); al=mix(al,vec3(.42,.46,.5),cap); sp=1.;`, '', PLANETA),
  // Promoforia
  corpo(`    float r=rg(m*2.6+4.); al=mix(B,A,smoothstep(.35,.75,r));
    float cr=pow(1.-abs(2.*fb(m*3.1+vec3(0,uT*.012,0))-1.),22.);
    em=C*cr*1.5+vec3(1.,.8,.35)*pow(cr,4.)*.8; em*=.8+.2*sin(uT*2.+m.x*5.);`, '-rg(m*2.6+4.)*1.1', PLANETA),
  // David Barber, site
  corpo(`    float w=fb(m*vec3(2.,5.,2.)+uT*.01)*1.1; float b=fb(vec3(m.y*6.+w,w*2.,1.));
    al=mix(A,B,smoothstep(.25,.7,b)); al=mix(al,C,gs2(smoothstep(.55,.8,b))); sp=.35;`, '', PLANETA),
  // WebNote
  corpo(`    al=mix(A,A*.86,fb(m*9.)); float l=abs(fract(lat*3.6)-.5);
    al=mix(al,B,smoothstep(.055,.03,l)*step(abs(lat),1.15));
    al=mix(al,vec3(.85,.25,.2),smoothstep(.022,.012,abs(lon+1.2))*step(abs(lat),1.15));`, 'fb(m*9.)*.12', PLANETA),
  // D’pazz
  corpo(`    float c=fb(m*2.1+11.); float land=smoothstep(.5,.53,c);
    al=mix(A,B,land*(.6+.6*fb(m*8.))); sp=.8*(1.-land);
    float cl=smoothstep(.55,.8,fb(m*vec3(3.,5.,3.)+uT*.015)); al=mix(al,vec3(.9),cl*.55);
    for(int i=0;i<3;i++){ float f=float(i); vec3 n=normalize(vec3(sin(f*2.1+.4),cos(f*1.3)*.8,cos(f*2.9)));
      float d=abs(dot(m,n)); vec3 e=normalize(cross(n,vec3(0,1,0))); float a=atan(dot(m,e),dot(m,cross(n,e)));
      float ds=step(.5,fract(a*9.)); float hd=fract(a/6.2832-uT*.05-f*.3);
      em+=C*smoothstep(.009,.004,d)*(ds*.5+pow(hd,24.)*2.); }`, 'smoothstep(.47,.6,fb(m*2.1+11.))*.5+fb(m*8.)*.15', PLANETA),
  // planeta do visitante
  corpo(`    float f=uU.y; vec3 q=m*f+uU.w; float w=fb(q)*uU.z;
    if(uU.x<.33){ float b=fb(vec3(m.y*f*2.4+w,w,uU.w)); al=mix(A,B,smoothstep(.3,.68,b)); al=mix(al,C,gs2(smoothstep(.58,.82,b))*.7); }
    else if(uU.x<.66){ float c=fb(q+w); al=mix(A,B,smoothstep(.62,.66,c)); em=C*smoothstep(.02,.0,abs(c-.64))*.55; sp=.6; }
    else { float r=rg(q); al=mix(A,B*.6,smoothstep(.4,.8,r)); em=C*pow(1.-abs(2.*fb(q*1.3)-1.),20.)*1.2; }`, 'fb(m*uU.y+uU.w)*.8*(1.-.7*step(uU.x,.33))', PLANETA),
  // BookWeb
  corpo(`    vec2 g=vec2(lon*2.5465,lat*4.6); vec2 id=floor(g), c=fract(g)-.5; float f=step(abs(lat),1.05);
    float bx=max(abs(c.x),abs(c.y)); float tile=smoothstep(.45,.42,bx)*f; float rn=h2(id+7.);
    al=mix(B,A*(.88+.12*rn),tile); float dia=mod(id.x+floor(uT*.35),16.);
    float hj=step(abs(dia-3.),.1)*step(abs(id.y),.1); al=mix(al,vec3(.05,.02,.02),hj*tile); em=C*hj*smoothstep(.47,.44,bx)*smoothstep(.36,.42,bx)*1.6;
    float dot0=smoothstep(.13,.1,length(c)); al=mix(al,B*1.25,dot0*tile*(1.-hj)*step(.42,rn)); em+=C*dot0*hj*1.5; sp=.15;`, '', PLANETA),
  // Nossa Casa
  corpo(`    float c=fb(m*2.4+5.); al=mix(A,B,smoothstep(.5,.56,c)); al=mix(al,A*1.5,smoothstep(.45,.75,fb(m*7.))*.5);
    vec2 g=vec2(lon*15.915,lat*17.); vec2 id=floor(g), q=fract(g)-.5; float rn=h2(id+3.);
    float qd=step(.5,h2(floor(id/4.)+11.))*step(abs(lat),1.1); float wd=smoothstep(.34,.28,max(abs(q.x),abs(q.y)))*step(.05,abs(q.x))*step(.05,abs(q.y));
    em=C*wd*qd*step(.42,rn)*(.75+.25*sin(uT*.7+rn*40.)); `, 'smoothstep(.44,.6,fb(m*2.4+5.))*.45+fb(m*9.)*.12', PLANETA),
];
