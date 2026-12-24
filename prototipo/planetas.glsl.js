// Shader único: estrela-letreiro, planetas, luas, órbitas e fundo num só passe.
window.WC_VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1., 0., 1.); }`;

window.WC_FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uR; uniform float uT; uniform mat3 uM; uniform float uF; uniform vec2 uSh;
uniform vec4 uS[14];                 // esferas relativas à câmera: xyz, raio
uniform vec3 uA[8]; uniform vec3 uB[8]; uniform vec3 uC[8];
uniform vec3 uO;                     // estrela relativa à câmera
uniform vec4 uW;                     // letreiro: centro xy, meia largura, visível
uniform float uTA; uniform vec2 uL; uniform float uFl; uniform float uRay;
uniform float uOrb; uniform float uOr[7];
uniform vec4 uU;                     // semente do planeta do visitante
uniform float uRing; uniform float uFill;   // luz de apoio na visão geral
uniform sampler2D uTx; uniform sampler2D uNm;

float h1(vec3 p){ p=fract(p*.3183099+vec3(.1,.2,.3)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fb(vec3 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*ns(p); p=p*2.03+7.1; a*=.5; } return s; }
float rg(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*(1.-abs(2.*ns(p)-1.)); p=p*2.1+3.7; a*=.5; } return s; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }

vec3 al,em; float sp;
float relief(int k, vec3 m){
  if(k==1) return rg(m*2.4+fb(m*2.)*1.2)*.9;
  if(k==3) return -rg(m*2.6+4.)*1.1;
  if(k==5) return fb(m*9.)*.12;
  if(k==6) return smoothstep(.47,.6,fb(m*2.1+11.))*.5+fb(m*8.)*.15;
  if(k==7) return fb(m*uU.y+uU.w)*.8*(1.-.7*step(uU.x,.33));
  return 0.;
}
void surf(int k, vec3 m){
  vec3 A=uA[k],B=uB[k],C=uC[k]; em=vec3(0.); sp=0.;
  float lat=asin(clamp(m.y,-1.,1.)), lon=atan(m.z,m.x);
  if(k==0){                                   // horizonte: noite com luzes de cidades
    float c=fb(m*7.); al=mix(A,B,smoothstep(.42,.62,c));
    vec3 g=m*150.; vec3 id=floor(g); float r=h1(id);
    float d=length(fract(g)-.5);
    float land=smoothstep(.5,.66,fb(m*7.))*smoothstep(.4,.7,ns(m*34.));
    em=C*land*step(.62,r)*smoothstep(.42,.0,d)*(1.1+.5*sin(uT*1.3+r*90.));
    float v=1.-abs(2.*ns(m*22.)-1.); em+=C*.16*pow(v,14.)*land;
  } else if(k==1){                            // WebGym: córtex com impulsos
    float r=rg(m*2.4+fb(m*2.)*1.2); al=mix(A,B,smoothstep(.45,.85,r));
    float v=pow(1.-abs(2.*ns(m*4.2+fb(m*3.))-1.),16.);
    em=C*v*(.55+.9*pow(.5+.5*sin(m.y*7.+m.x*4.-uT*1.6),4.)); sp=.5;
  } else if(k==2){                            // David Barber: poste de barbeiro
    float u=fract(lon*.6366*1.+lat*1.15); float w=.012;
    float r=smoothstep(0.,w,u)-smoothstep(.25,.25+w,u), b=smoothstep(.5,.5+w,u)-smoothstep(.75,.75+w,u);
    al=vec3(.86,.88,.9); al=mix(al,A,r); al=mix(al,B,b);
    float cap=smoothstep(1.02,1.05,abs(lat)); al=mix(al,vec3(.42,.46,.5),cap); sp=1.;
  } else if(k==3){                            // Promoforia: lava
    float r=rg(m*2.6+4.); al=mix(B,A,smoothstep(.35,.75,r));
    float cr=pow(1.-abs(2.*fb(m*3.1+vec3(0,uT*.012,0))-1.),22.);
    em=C*cr*1.5+vec3(1.,.8,.35)*pow(cr,4.)*.8; em*=.8+.2*sin(uT*2.+m.x*5.);
  } else if(k==4){                            // David Barber site: gigante de ouro
    float w=fb(m*vec3(2.,5.,2.)+uT*.01)*1.1; float b=fb(vec3(m.y*6.+w,w*2.,1.));
    al=mix(A,B,smoothstep(.25,.7,b)); al=mix(al,C,pow(smoothstep(.55,.8,b),2.)); sp=.35;
  } else if(k==5){                            // WebNote: papel pautado
    al=mix(A,A*.86,fb(m*9.)); float l=abs(fract(lat*3.6)-.5);
    al=mix(al,B,smoothstep(.055,.03,l)*step(abs(lat),1.15));
    al=mix(al,vec3(.85,.25,.2),smoothstep(.022,.012,abs(lon+1.2))*step(abs(lat),1.15));
  } else if(k==6){                            // D'pazz: oceano, terras e rotas
    float c=fb(m*2.1+11.); float land=smoothstep(.5,.53,c);
    al=mix(A,B,land*(.6+.6*fb(m*8.))); sp=.8*(1.-land);
    float cl=smoothstep(.55,.8,fb(m*vec3(3.,5.,3.)+uT*.015)); al=mix(al,vec3(.9),cl*.55);
    for(int i=0;i<3;i++){ float f=float(i); vec3 n=normalize(vec3(sin(f*2.1+.4),cos(f*1.3)*.8,cos(f*2.9)));
      float d=abs(dot(m,n)); vec3 e=normalize(cross(n,vec3(0,1,0))); float a=atan(dot(m,e),dot(m,cross(n,e)));
      float ds=step(.5,fract(a*9.)); float hd=fract(a/6.2832-uT*.05-f*.3);
      em+=C*smoothstep(.009,.004,d)*(ds*.5+pow(hd,24.)*2.); }
  } else {                                    // planeta do visitante
    float f=uU.y; vec3 q=m*f+uU.w; float w=fb(q)*uU.z;
    if(uU.x<.33){ float b=fb(vec3(m.y*f*2.4+w,w,uU.w)); al=mix(A,B,smoothstep(.3,.68,b)); al=mix(al,C,pow(smoothstep(.58,.82,b),2.)*.7); }
    else if(uU.x<.66){ float c=fb(q+w); al=mix(A,B,smoothstep(.62,.66,c)); em=C*smoothstep(.02,.0,abs(c-.64))*.55; sp=.6; }
    else { float r=rg(q); al=mix(A,B*.6,smoothstep(.4,.8,r)); em=C*pow(1.-abs(2.*fb(q*1.3)-1.),20.)*1.2; }
  }
}
vec3 spin(int k, vec3 n){ float s=k==0?.004:k==2?.16:.05; n.xy=rot(k==0?.2:k==5?.18:.32)*n.xy; n.xz=rot(uT*s+float(k)*1.7)*n.xz; return n; }

vec3 stars(vec3 d){
  vec3 c=vec3(0.);
  for(int i=0;i<2;i++){ float s=i==0?70.:140.; vec3 g=d*s,id=floor(g); float r=h1(id+float(i)*19.);
    if(r>.972){ vec3 pt=(id+.5+.3*(vec3(h1(id+1.),h1(id+2.),h1(id+3.))-.5)); float q=length(cross(d,normalize(pt)))*s;
      float b=(r-.972)/.028; c+=mix(vec3(.75,1.,.82),vec3(1.,.95,.85),h1(id+5.))*smoothstep(.16,.0,q)*(.25+b*b*.9)*(.8+.2*sin(uT*(1.+r)+r*400.)); } }
  float n=fb(d*2.3+3.); c+=vec3(.004,.045,.022)*smoothstep(.45,.8,n)+vec3(.0,.02,.028)*smoothstep(.5,.85,fb(d*3.1+9.));
  return c;
}
float word(vec2 q,float l){ vec2 t=(q-uW.xy)/uW.z; t=vec2(t.x*.5+.5,.5-t.y*.5/uTA); return textureLod(uTx,t,l).r; }
float hid(vec2 q){ vec3 r=normalize(uM*vec3(q-uSh,uF)); vec3 c=uS[0].xyz; float b=dot(c,r); return smoothstep(-.02,.03,(length(c-r*b)-uS[0].w)/uS[0].w*8.); }

void main(){
  vec2 uv=(gl_FragCoord.xy*2.-uR)/uR.y; vec3 rd=normalize(uM*vec3(uv-uSh,uF)); float px=2./(uR.y*uF);
  vec3 col=stars(rd), front=vec3(0.);
  float ts=uW.w>.5?length(uO):1e8, tm=0.; vec3 tc=vec3(0.);

  // órbitas no plano y=0
  float to=-1.; 
  if(uOrb>.01 && abs(rd.y)>1e-4){ to=uO.y/rd.y; if(to>0.){ vec3 p=rd*to-uO; float r=length(p.xz); float w=max(fwidth(r),.0001);
    float ln=0.; for(int i=0;i<7;i++) ln+=smoothstep(1.5,.4,abs(r-uOr[i])/w)*(i==6?.4:1.);
    col+=vec3(.1,.6,.2)*ln*uOrb*smoothstep(160.,30.,to)*smoothstep(6.,.6,w); } }

  // luz da estrela
  if(uW.w>.5){
    float d=length((uv-uW.xy)*vec2(.55,1.))/uW.z; 
    col+=vec3(.02,.42,.1)*exp(-d*3.2)*.5*uFl;
    if(uRay>.01){
      float s=0.,wt=1.,j=h2(gl_FragCoord.xy); const int N=30; vec2 st=(uL-uv)/float(N)*.94; vec2 q=uv+st*j; bool hz=uS[0].w>0.;
      for(int i=0;i<N;i++){ float a=word(q,float(i)*.09+1.); if(hz&&a>.004) a*=hid(q); s+=a*wt; wt*=.95; q+=st; }
      s/=11.; vec3 ry=mix(vec3(.01,.62,.06),vec3(.62,1.,.6),clamp(s*1.05,0.,1.))*s*uRay*uFl;
      col+=ry; front+=ry*.16;
    }
    float t=word(uv,0.), g=word(uv,3.5);
    tc=mix(vec3(1.5,2.9,1.5),vec3(3.),.5+.5*g)*min(uFl,1.6); tm=t; col=mix(col,tc,t);
  }

  // corpo mais próximo
  float tb=1e9; int id=-1; float cov=0.;
  for(int i=0;i<14;i++){ vec4 s=uS[i]; if(s.w<=0.) continue; float b=dot(s.xyz,rd); if(b<=0.) continue;
    float d=length(s.xyz-rd*b); float c=clamp((s.w-d)/(b*px)+.5,0.,1.);
    if(c>0.){ float t=b-sqrt(max(s.w*s.w-d*d,0.)); if(t<tb){ tb=t; id=i; cov=c; } }
    if(i<8){ float h=max(d-s.w,0.)/s.w; vec3 n=normalize(rd*b-s.xyz), ld=normalize(uO-s.xyz);
      float lit=i==0?1.:smoothstep(-.35,.8,dot(n,ld));
      vec3 gl=uC[i]*exp(-h*(i==0?75.:11.))*lit*(i==0?.9*uFl*exp(-pow(abs(uv.x-uL.x*.5)*.75,2.)):.38);
      if(i==0) col+=gl; else if(b<tb+s.w) front+=gl*(1.-c); } }
  if(id>=0){
    vec4 s=uS[id]; vec3 P=rd*tb, n=normalize(P-s.xyz), ld=normalize(uO-s.xyz), c;
    if(id<8){
      vec3 m=spin(id,n), lm=spin(id,ld); surf(id,m);
      float nl=dot(n,ld); float bm=id==0||id==2||id==4?0.:(relief(id,m)-relief(id,normalize(m+lm*.02)))*7.;
      float df=clamp(smoothstep(-.12,1.,nl)*(1.+clamp(bm,-.7,.9)),0.,2.);
      float fr=pow(1.-max(dot(n,-rd),0.),id==0?7.:3.2);
      c=al*(df*1.25+.018+uFill*(id==0?0.:.75*max(dot(n,-rd),0.)))+em*(id==0?1.:mix(1.,.55,clamp(nl,0.,1.)));
      c+=sp*pow(max(dot(reflect(rd,n),ld),0.),70.)*.45*step(0.,nl);
      if(id==0) c+=vec3(.12,.95,.28)*fr*1.3*uFl*exp(-pow(abs(uv.x-uL.x*.5)*.8,2.));
      else c+=uC[id]*fr*smoothstep(-.3,.7,nl)*.9;
    } else { // luas: módulos escolhidos
      float r=fb(n*4.+float(id)*5.); c=mix(vec3(.5),uC[7],.45)*(.55+r*.8)*(smoothstep(-.1,1.,dot(n,ld))*1.2+.05);
      c+=uC[7]*pow(1.-max(dot(n,-rd),0.),3.)*.4;
    }
    col=mix(col,c,cov); if(tb>ts) col=mix(col,tc,tm);
  }
  // anel com o nome do negócio
  if(uRing>.01){ vec3 c=uS[7].xyz; vec3 N=normalize(vec3(.22,1.,.12)); N=normalize(N+uM[2]*-.32); float t=dot(c,N)/dot(rd,N); float r0=uS[7].w;
    if(t>0.&&r0>0.){ vec3 q=rd*t-c; float rr=length(q)/r0; float v=(rr-1.34)/.46; if(v>0.&&v<1.&&(t<tb||id!=7)){
      vec3 bx=normalize(cross(N,uM[2])), bz=cross(bx,N); float u=atan(dot(q,bx),dot(q,bz))/6.28318; 
      float a=textureLod(uNm,vec2(fract(u+uT*.012),v),0.).r; vec3 ld=normalize(uO-c); float b=dot(-ld,normalize(q)); 
      float sh=(b>0.&&length(q-(-ld)*dot(q,-ld))<r0)?.18:1.;
      float edge=smoothstep(0.,.02,v)*smoothstep(1.,.98,v); float k=(a*.95+.1*edge+.4*(smoothstep(.03,.0,v)+smoothstep(.97,1.,v)))*uRing;
      col=mix(col,mix(uC[7],vec3(1.),.45)*mix(.75,1.,a)*sh,clamp(k,0.,1.)); } } }
  col+=front;
  col=1.-exp(-col*1.55);
  col*=1.-.22*dot(uv*.6,uv*.6);
  col+=(h2(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;
  o=vec4(col,1.);
}`;
