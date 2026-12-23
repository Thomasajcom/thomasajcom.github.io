/* The woodcut look: every surface is flat colour, engraved hatching and black
 * ink, printed on bone paper. Materials write colour and, separately, normal
 * and depth; the print pass turns those into cut outlines. */
import * as THREE from "../lib/three.module.js";

export const PAL = {
  ink: "#14100c", bone: "#e9dfc6", vellum: "#d9ccac", madder: "#9e2b25", sea: "#5f8b80", deep: "#3a645c",
  mist: "#a9b9a6", wood: "#a58a62", woodDark: "#6d5539", iron: "#5a564c", ochre: "#c08a35", skin: "#d8bd95"
};
const C = (h) => { const n = parseInt(h.slice(1), 16); return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
export const rgb = C;

export const NOISE = /* glsl */`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15; }
`;
export const WAVE = /* glsl */`
float wave(vec2 p,float t){ return .20*sin(p.x*.33+t*.8)+.17*sin(p.y*.46-t*1.0+p.x*.14)+.09*sin((p.x+p.y)*.8+t*1.5); }
`;
export const waveAt = (x, z, t) => 0.2 * Math.sin(x * 0.33 + t * 0.8) + 0.17 * Math.sin(z * 0.46 - t + x * 0.14) + 0.09 * Math.sin((x + z) * 0.8 + t * 1.5);

/* shared by every material, so one write per frame drives them all */
export const U = { uTime: { value: 0 }, uLight: { value: new THREE.Vector3(-0.55, 0.75, 0.45).normalize() }, uPx: { value: 1 } };

const VERT = /* glsl */`
out vec3 vN,vW,vL,vTint; out vec2 vUv; out float vD;
uniform float uTime,uBelly,uSlack;
void main(){
  vec3 p=position,n=normal; vUv=uv; vL=position; vTint=vec3(1.);
  #ifdef SAIL
    float a=sin(uv.x*3.14159), b=sin(clamp(uv.y*1.15,0.,1.)*3.14159*.62+.35);
    float fl=sin(uTime*2.6+uv.y*5.+uv.x*3.)*.10+sin(uTime*4.1+uv.x*9.)*.05;
    float bel=uBelly*(1.-uSlack)*a*b + fl*(1.-uv.y)*(1.+uSlack*3.);
    p.z+=bel; n=normalize(vec3(-cos(uv.x*3.14159)*uBelly*.55*b,(uv.y-.5)*.8,1.));
  #endif
  #ifdef USE_INSTANCING
    p=(instanceMatrix*vec4(p,1.)).xyz; n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vTint=instanceColor;
  #endif
  vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*n);
  vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv;
}`;

const FRAG = /* glsl */`
layout(location=0) out vec4 oCol; layout(location=1) out vec4 oInfo;
in vec3 vN,vW,vL,vTint; in vec2 vUv; in float vD;
uniform vec3 uCol,uCol2,uLight,uHd; uniform float uTime,uPx,uPat,uHuv,uFlash,uDamage,uShade,uChar;
${NOISE}
const vec3 INK=vec3(.078,.063,.047);
/* engraved lines of constant thickness on the page, whatever the distance */
float hatch(float c,float dark,float gap){
  float fw=max(fwidth(c),1e-5), p=exp2(ceil(log2(fw*gap*uPx)));
  float t=abs(fract(c/p+.18*vn(vW.xy*1.7+vW.z))-.5)*2.;
  float e=fw/p*2.2; return 1.-smoothstep(dark-e,dark+e,t);
}
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;
  vec3 base=uCol*vTint; float ink=0.;
  if(uPat>.5&&uPat<1.5){                      /* clinker planks: a cut line at each lap */
    float s=fract(vUv.y), e=fwidth(vUv.y)*1.4; ink=max(ink,1.-smoothstep(.10,.10+e,s));
    ink=max(ink,hatch(vUv.y*.9+vn(vec2(vUv.x*26.,vUv.y*3.))*.12,.20,5.)*.8);
    vec2 r=vec2(fract(vUv.x*26.)-.5,(s-.24)*1.6); ink=max(ink,1.-smoothstep(.05,.09,length(r*vec2(.45,1.))));
  } else if(uPat<2.5&&uPat>1.5){              /* painted shield: quarters and a rim */
    vec2 q=vUv-.5; float r=length(q)*2., a=atan(q.y,q.x);
    float k=step(0.,sin(a*2.+.4)); base=mix(base,uCol2,k*step(r,1.01));
    ink=max(ink,smoothstep(.86,.9,r)); 
    ink=max(ink,1.-smoothstep(.24,.28,abs(r-.05)));
  } else if(uPat<3.5&&uPat>2.5){              /* lozenge sail */
    vec2 q=vec2(vUv.x*6.+vUv.y*4.,vUv.x*6.-vUv.y*4.); vec2 c=floor(q);
    base=mix(base,uCol2,mod(c.x+c.y,2.)); vec2 f=abs(fract(q)-.5); 
    ink=max(ink,smoothstep(.455,.48,max(f.x,f.y)));
  } else if(uPat<4.5&&uPat>3.5){              /* striped sail */
    float s=vUv.x*7.; base=mix(base,uCol2,step(.5,fract(s*.5)));
    ink=max(ink,smoothstep(.46,.49,abs(fract(s)-.5)));
  } else if(uPat<5.5&&uPat>4.5){              /* deck boards */
    float s=fract(vUv.y); float e=fwidth(vUv.y); ink=max(ink,1.-smoothstep(.06,.06+e*1.5,s));
    float b=floor(vUv.y); ink=max(ink,1.-smoothstep(.02,.05,abs(fract(vUv.x*2.+h21(vec2(b,3.)))-.5)));
    ink=max(ink,hatch(vUv.y*.8+vn(vec2(vUv.x*9.,vUv.y*3.))*.4,.16,6.)*.7);
    base*=.86+.22*h21(vec2(b,1.));
  }
  #ifdef SAIL
    float hole=fbm(vUv*vec2(5.,4.)+2.3)+.16*vn(vUv*22.); float edge=vUv.y+.35*vn(vec2(vUv.x*14.,1.));
    float cut=uDamage*.62; if(hole<cut*.75+.02||edge<uDamage*.62-.05) discard;
    if(uDamage>.01){ ink=max(ink,1.-smoothstep(0.,.035,hole-cut*.75-.02)); ink=max(ink,1.-smoothstep(0.,.05,edge-uDamage*.62+.05)); }
  #endif
  float lam=dot(n,uLight)*.5+.5; lam=mix(1.,lam,uShade);
  float dark=smoothstep(.72,.16,lam);
  base*=mix(1.,.74,step(lam,.42));
  float hc=uHuv>0.?vUv.y*uHuv:dot(vL,uHd);
  if(dark>.06) ink=max(ink,hatch(hc,dark*.92,6.));
  ink=max(ink,step(lam,.14));
  base=mix(base,INK,uChar*step(vn(vW.xy*2.3+vW.z),.35+uChar*.4));
  vec3 c=mix(base,INK,clamp(ink,0.,1.));
  c=mix(c,vec3(.93,.88,.76),uFlash*(1.-ink*.6));
  oCol=vec4(c,1.); oInfo=vec4(n*.5+.5,vD);
}`;

export function ink(col, o = {}) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG,
    side: o.double || o.sail ? THREE.DoubleSide : THREE.FrontSide,
    defines: o.sail ? { SAIL: 1 } : {},
    uniforms: {
      ...U, uCol: { value: C(col) }, uCol2: { value: C(o.col2 || PAL.bone) }, uPat: { value: o.pat || 0 },
      uHd: { value: o.hd || new THREE.Vector3(0.5, 1, 0.5) }, uHuv: { value: o.huv || 0 }, uFlash: { value: 0 },
      uDamage: { value: 0 }, uBelly: { value: o.belly ?? 1.1 }, uSlack: { value: 0 }, uShade: { value: o.shade ?? 1 }, uChar: { value: 0 }
    }
  });
}

/* ───────── sea and sky ───────── */
export function seaMaterial() {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { ...U, uShip: { value: [new THREE.Vector4(0, 0, 2, 8), new THREE.Vector4(0, -60, 8, 2)] }, uFoam: { value: new THREE.Vector2(1, 1) }, uStorm: { value: 0 } },
    vertexShader: `${WAVE} out vec3 vW; out float vD,vH; uniform float uTime;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float f=smoothstep(150.,60.,length(w.xz)); vH=wave(w.xz,uTime)*f; w.y+=vH; vW=w.xyz; vec4 m=viewMatrix*w; vD=-m.z; gl_Position=projectionMatrix*m; }`,
    fragmentShader: `layout(location=0) out vec4 oCol; layout(location=1) out vec4 oInfo; in vec3 vW; in float vD,vH;
      uniform float uTime,uStorm; uniform vec4 uShip[2]; uniform vec2 uFoam; ${NOISE}
      float band(float v,float a){ float e=fwidth(v)*1.1+.001; return smoothstep(a-e,a+e,v); }
      void main(){
        vec2 p=vW.xz; float t=uTime;
        float far=smoothstep(35.,170.,vD), al=1.-smoothstep(.25,1.1,fwidth(p.y)*.9);
        vec2 q=p+vec2(vn(p*.3)*2.,vn(p*.23+5.)*1.4);
        float n=.6*vn(vec2(q.x*.16+t*.05,q.y*.75-t*.12))+.4*vn(vec2(q.x*.42-t*.07,q.y*1.9+t*.1));
        float big=vn(vec2(p.x*.05,p.y*.16-t*.05));
        n=mix(.5,n,mix(.35,1.,al)); n+=vH*.55+(big-.5)*.35;
        vec3 deep=vec3(.20,.36,.33), mid=vec3(.37,.545,.50), hi=vec3(.60,.70,.62), bone=vec3(.89,.86,.75);
        vec3 c=mix(deep,mid,band(n,.36)); c=mix(c,hi,band(n,.60)); c=mix(c,bone,band(n,.79));
        float cut=band(n,.335)-band(n,.36); c=mix(c,vec3(.09,.11,.10),cut*.75*(1.-far));
        c=mix(c,mix(hi,bone,.35),far*.62);
        for(int i=0;i<2;i++){ vec2 d=(p-uShip[i].xy)/uShip[i].zw; float r=length(d)+(.22*vn(p*1.3+t*.7)-.11);
          float ring=smoothstep(1.55,1.02,r)*uFoam[i]; float s=vn(vec2(p.x*2.2,p.y*2.2)-t*.8);
          c=mix(c,bone,band(ring*(.55+.7*s),.5)); c=mix(c,vec3(.09,.12,.11),(1.-smoothstep(.98,1.04,r))*uFoam[i]*.75); }
        oCol=vec4(c,1.); oInfo=vec4(0.,0.,0.,vD); }`
  });
}
export function skyMaterial() {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, uniforms: { ...U },
    vertexShader: `out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `layout(location=0) out vec4 oCol; layout(location=1) out vec4 oInfo; in vec3 vP; uniform float uTime; ${NOISE}
      float band(float v,float a){ float e=fwidth(v)*1.1+.001; return smoothstep(a-e,a+e,v); }
      void main(){ vec3 d=normalize(vP); float az=atan(d.x,-d.z), y=d.y;
        vec3 bone=vec3(.905,.868,.765), pale=vec3(.79,.79,.69), grey=vec3(.60,.67,.60), dk=vec3(.40,.51,.47);
        float sl=y+az*.10; float t=uTime*.006;
        float n=.62*vn(vec2(az*2.6+t,sl*21.))+.38*vn(vec2(az*7.+t*2.,sl*58.)); n+=smoothstep(.02,.5,y)*.16-.06;
        vec3 c=mix(bone,pale,band(n,.44)); c=mix(c,grey,band(n,.585)); c=mix(c,dk,band(n,.70));
        /* rain, far off */
        float rn=vn(vec2(az*3.,4.)); float ray=vn(vec2((az-y*.35)*70.,y*3.)); c=mix(c,pale,step(.62,rn)*band(ray,.6)*smoothstep(.22,.03,y)*.8);
        float s=length(vec2(az+.34,(y-.155)*1.02)); c=mix(c,vec3(.95,.92,.83),1.-band(s,.062)); 
        c=mix(c,vec3(.62,.17,.145),(1.-band(s,.046))*.92);
        c=mix(c,grey,band(vn(vec2(az*5.+t,sl*60.)),.66)*(1.-band(s,.07))*.9);
        float h2=.030+.034*vn(vec2(az*3.6,2.))+.012*vn(vec2(az*17.,8.)), h1=.010+.040*vn(vec2(az*4.7+4.,9.))*smoothstep(.05,.8,abs(az+.05))+.007*vn(vec2(az*24.,1.));
        if(y<h2) c=vec3(.60,.68,.62); if(y<h1) c=mix(vec3(.36,.48,.445),vec3(.20,.28,.26),band(vn(vec2(az*60.+y*300.,y*130.)),.62));
        oCol=vec4(c,1.); oInfo=vec4(0.,0.,0.,900.); }`
  });
}

/* ───────── the print pass ───────── */
export class Press {
  constructor(renderer) {
    this.r = renderer;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false,
      uniforms: { tC: { value: null }, tI: { value: null }, uR: { value: new THREE.Vector2() }, uT: { value: 0 }, uW: { value: 1 }, uHurt: { value: 0 }, uVig: { value: 1 }, uFade: { value: 0 } },
      vertexShader: "out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",
      fragmentShader: `out vec4 o; in vec2 v; uniform sampler2D tC,tI; uniform vec2 uR; uniform float uT,uW,uHurt,uVig,uFade; ${NOISE}
        void main(){
          vec2 px=1./uR; vec2 j=(vec2(vn(v*uR/26./uW+uT*9.),vn(v*uR/26./uW+40.+uT*9.))-.5)*1.5*uW*px;
          vec2 q=v+j; vec4 c=texture(tI,q); float e=0.,any=dot(c.rgb,c.rgb); float w=uW;
          vec4 l=texture(tI,q-vec2(px.x*w,0.)),r=texture(tI,q+vec2(px.x*w,0.)),u=texture(tI,q+vec2(0.,px.y*w)),d=texture(tI,q-vec2(0.,px.y*w));
          any+=dot(l.rgb,l.rgb)+dot(r.rgb,r.rgb)+dot(u.rgb,u.rgb)+dot(d.rgb,d.rgb);
          if(any>.01){
            float lap=abs(l.a+r.a-2.*c.a)+abs(u.a+d.a-2.*c.a); e=smoothstep(.022,.06,lap/min(c.a,min(min(l.a,r.a),min(u.a,d.a))));
            vec3 nl=l.rgb-r.rgb,nu=u.rgb-d.rgb; float ne=dot(nl,nl)+dot(nu,nu); e=max(e,smoothstep(.16,.42,ne)*.95);
          }
          vec3 col=texture(tC,v+vec2(.7,-.6)*px*uW).rgb;            /* the colour block sits a hair off the key block */
          col=mix(col,vec3(.078,.063,.047),clamp(e,0.,1.));
          float lum=dot(col,vec3(.33)); vec2 s=v*uR/uW;
          float g=vn(s*.9)*.5+vn(s*.33+9.)*.3+vn(s*.045)*.2; col*=.93+.12*g;
          col=mix(col,vec3(.86,.80,.67),step(.79,vn(s*.62+3.)*.75+vn(s*.11)*.25)*(1.-smoothstep(.1,.35,lum))*.5);  /* ink that did not take */
          vec2 z=(v-.5)*vec2(1.05,1.12); float vg=smoothstep(.30,.80,length(z)); col*=1.-.42*vg*uVig;
          col=mix(col,vec3(.50,.10,.08),uHurt*(.12+.75*vg));
          col=mix(col,vec3(.078,.063,.047),uFade);
          o=vec4(col,1.); }`
    });
    this.scene = new THREE.Scene(); this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));
  }
  size(w, h) {
    this.rt && this.rt.dispose();
    this.rt = new THREE.WebGLRenderTarget(w, h, { count: 2, samples: 4, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.w = w; this.h = h;
  }
  draw(scene, cam, target = null, lines = 1) {
    const r = this.r, u = this.mat.uniforms;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam);
    u.tC.value = this.rt.textures[0]; u.tI.value = this.rt.textures[1]; u.uR.value.set(this.w, this.h);
    u.uW.value = Math.max(0.9, (this.h / 900) * 1.15 * lines);
    r.setRenderTarget(target); r.render(this.scene, this.cam);
  }
}
