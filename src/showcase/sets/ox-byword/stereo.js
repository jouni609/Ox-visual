export const vert = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`
export const frag = `#version 300 es
precision highp float;precision highp int;out vec4 oC;uniform int uN;uniform int uS;uniform int uA;uniform int uF;
uniform vec2 uRes;uniform vec2 uOff;uniform float uEye;uniform float uMate;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.15+ns(p*8.7)*.08;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float el(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cc(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 u(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 ox(vec3 p,float id){
vec3 q=vec3(abs(p.x),p.yz);
float d=el(q-vec3(0,1.1,-1.15),vec3(.43,.47,1.05));
d=sm(d,el(q-vec3(.1,1.05,-.32),vec3(.3,.44,.4)),.2);
d=sm(d,el(q-vec3(0,.72,-.12),vec3(.15,.24,.2)),.2);
d=sm(d,cc(q,vec3(0,1.3,-.4),vec3(0,1.33,.28),.27,.185),.2);
d=sm(d,el(q-vec3(0,1.04,.12),vec3(.06,.26,.2)),.16);
float g=cc(q,vec3(.2,.92,-.22),vec3(.2,.5,-.13),.135,.076);
g=sm(g,cc(q,vec3(.2,.5,-.13),vec3(.195,.17,-.18),.074,.05),.05);
g=sm(g,el(q-vec3(.2,.47,-.1),vec3(.077,.085,.077)),.04);
g=sm(g,el(q-vec3(.195,.15,-.16),vec3(.064,.06,.07)),.04);
float k=cc(q,vec3(.24,.9,-1.75),vec3(.24,.52,-1.95),.18,.075);
k=sm(k,cc(q,vec3(.24,.52,-1.95),vec3(.22,.14,-1.85),.07,.05),.05);
d=sm(d,min(g,k),.12);
vec2 r=vec2(d,1.);
float hf=el(q-vec3(.195,.055,-.12),vec3(.08,.085,.105));hf=max(hf,-(abs(q.x-.195)-.008));hf=min(hf,el(q-vec3(.22,.06,-1.8),vec3(.08,.1,.11)));hf=max(hf,-q.y);
r=u(r,vec2(hf,5.));
vec3 c=p-vec3(0,1.38,.32);c.xz=rt(id>0.?.46:-.1)*c.xz;c.xy=rt(id>0.?-.08:.03)*c.xy;c.yz=rt(id>0.?-.07:-.04)*c.yz;
vec3 m=vec3(abs(c.x),c.yz);
float e=el(m-vec3(0,.04,.18),vec3(.168,.18,.17));
e=sm(e,cc(m,vec3(0,.0,.24),vec3(0,-.33,.44),.138,.098),.09);
e=sm(e,el(m-vec3(.1,-.12,.24),vec3(.075,.15,.13)),.07);
e=sm(e,el(m-vec3(0,.17,.13),vec3(.13,.075,.1)),.07);
e=sm(e,el(m-vec3(.115,.055,.27),vec3(.05,.03,.05)),.04);
e=sm(e,el(m-vec3(0,-.385,.45),vec3(.135,.085,.1)),.06);
e=sm(e,el(m-vec3(0,-.46,.4),vec3(.085,.05,.085)),.04);
e=max(e,-(el(m-vec3(.07,-.36,.545),vec3(.034,.025,.05))));
e=e+.007*smoothstep(.014,.0,abs(m.y+.437+m.x*m.x*1.6))*step(.4,m.z);
e=max(e,-(el(m-vec3(.152,.005,.33),vec3(.036,.027,.05))));
float ea=0.;{vec3 w=m-vec3(.3,.045,.1);w.xy=rt(-.28)*w.xy;ea=el(w,vec3(.16,.066,.036));ea=max(ea,-el(w-vec3(.01,-.004,.04),vec3(.12,.042,.03)));}
e=sm(e,ea,.035);
vec2 hd=vec2(e,2.);
hd=u(hd,vec2(length(m-vec3(.138,.006,.303))-.034,4.));
vec3 w=m-vec3(.12,.47,.12);w.z-=.22*smoothstep(-.3,.25,w.y);float an=atan(w.y,w.x);an=an>2.6?-1.62:clamp(an,-1.62,.62);float hq=(an+1.62)/2.24;
vec2 ce=.3*vec2(cos(an),sin(an));float hn=(length(vec3(w.xy-ce,w.z))-mix(.056,.012,hq*hq*.6+hq*.4))*.9;
hd=u(hd,vec2(hn,3.));
hd=u(hd,vec2(length(w-vec3(.3*cos(.66),.3*sin(.66),0.))-.023,8.));
float j=sm(r.x,hd.x,hd.y<2.5?.1:.001);
return vec2(j,r.x<hd.x?r.y:hd.y);
}
vec2 yk(vec3 p){
float c=abs(abs(p.x)-.62);
float y=1.6+.05*smoothstep(.34,.0,c)-.03*smoothstep(.2,.0,abs(p.x));
vec3 b=p-vec3(0,y,.0);
float d=bx(b,vec3(1.0,.062+.018*smoothstep(.2,0.,abs(p.x)),.07),.045);
vec2 r=vec2(d*.85,6.);
vec3 w=vec3(abs(p.x)-.62,p.y,p.z-.02);
float a=w.y>1.12?length(vec2(abs(w.x)-.235,w.z))-.021:length(vec2(length(vec2(w.x,(w.y-1.12)*1.0))-.235,w.z))-.021;
a=max(a,w.y-1.8);
r=u(r,vec2(a,7.));
r=u(r,vec2(length(vec2(length(p.xy-vec2(0,1.44))-.075,p.z))-.014,8.));
r=u(r,vec2(cc(p,vec3(0,1.37,0),vec3(0,.98,-.5),.016,.016),8.));
return r;}
float gd(vec3 p){return p.y+.035*ns(p*vec3(3,1,3))+.02*ns(p*vec3(14,1,14))-.03;}
vec2 bg(vec3 p){
vec2 r=vec2(gd(p),9.);
vec3 b=p-vec3(2.6,0,-13.);float w=bx(b-vec3(0,1.5,0),vec3(2.6,1.5,2.),.02);
vec3 q=b-vec3(0,3.,0);float f=max(max(abs(q.x)*.62+q.y*.78-1.62,-q.y-.05),abs(q.z)-2.2);
r=u(r,vec2(w,10.));r=u(r,vec2(f,11.));
vec3 o=p-vec3(0,0,-6.);float x=mod(o.x+1.,2.)-1.;
float s=bx(vec3(x,o.y-.6,o.z),vec3(.06,.66,.06),.02);
float y=min(abs(o.y-.42),abs(o.y-.95));
s=min(s,length(max(vec2(y-.055,abs(o.z-.06)-.02),0.)));
r=u(r,vec2(s*.9,12.));
return r;}
vec2 mp(vec3 p){
vec2 r=bg(p);
float b=length(max(abs(p-vec3(0,1.,-.8))-vec3(1.25,1.15,1.75),0.));
if(b>.3)return u(r,vec2(b,0.));
r=u(r,yk(p));
float s=p.x<0.?-1.:1.;
if(s>0.||uMate>.5){vec2 o=ox(p-vec3(.62*s,0,0),s);r=u(r,o);}
if(uMate>.5||p.x<0.)r.x=min(r.x,abs(p.x)*.9+.09);
return r;}
void main(){
vec2 v=(gl_FragCoord.xy-uOff-.5*uRes)/uRes.y;
vec3 ro=vec3(uEye,1.36,6.2),rd=normalize(vec3(v.x*.42-uEye/6.2*.96,v.y*.42-.052,-1.));
float t=3.2;float hit=0.;float m=0.;int f=0,k=0;vec3 p=vec3(0),n=vec3(0),q0=ro+rd*t;float s=1.,q=.03,o=0.,w=1.,ep=0.;
vec3 L=normalize(vec3(-.62,.78,.62));
for(int i=0;i<uN;i++){
vec2 h=mp(q0);
if(f==0){if(h.x<.0005*t){hit=1.;m=h.y;p=q0;f=1;ep=.0016*t;}else{t+=h.x*.86;if(t>40.)break;q0=ro+rd*t;}}
else if(f==1){n+=.5773*(2.*vec3(k==1||k==2?1.:0.,k==2||k==3?1.:0.,k==1||k==3?1.:0.)-1.)*h.x;k++;if(k==4){f=2;k=0;n=normalize(n);q0=p+n*.012+L*q;}}
else if(f==2){s=min(s,9.*h.x/q);q+=clamp(h.x,.02,.25);k++;q0=p+n*.012+L*q;if(s<.01||q>4.||k==26){f=3;k=1;q0=p+n*.06;}}
else{o+=(.06*float(k)-h.x)*w;w*=.7;k++;if(k==5)break;q0=p+n*.06*float(k);}
if(f==1)q0=p+ep*.5773*(2.*vec3(k==1||k==2?1.:0.,k==2||k==3?1.:0.,k==1||k==3?1.:0.)-1.);
}
s=clamp(s,0.,1.);o=clamp(1.-1.5*o,0.,1.);
float sky=.96-.1*v.y-.12*fb(vec3(v*3.,1.));
float tr=smoothstep(.02,-.02,v.y-.13-.05*fb(vec3(v.x*9.,3.,1.))-.03*ns(vec3(v.x*40.,1.,1.)));
sky=mix(sky,.6,tr*.7);
float c=sky;
if(hit>.5&&t<40.){
float a=.5;float sp=0.;
if(m<2.5){vec3 q=p*vec3(120.,34.,60.);float fu=ns(q)+.6*ns(p*vec3(46.,18.,30.));n=normalize(n+.34*vec3(ns(q+7.)-.5,ns(q+3.)-.5,ns(q+11.)-.5)+.12*vec3(ns(p*24.)-.5,ns(p*24.+5.)-.5,0.));a=.2+.1*(fu-.8);sp=.16;
vec3 l=p-vec3(p.x<0.?-.62:.62,1.38,.32);
if(m>1.5){a*=mix(1.,1.25,smoothstep(.0,.1,l.y));float mz=smoothstep(-.3,-.37,l.y);a=mix(a,.4,mz*.8);sp=mix(sp,.5,mz);
if(p.x<0.){float st=smoothstep(.062,.03,length((l.xy-vec2(.005,.07))*vec2(1.,.62))+.02*(ns(p*40.)-.5));a=mix(a,.82,st*step(.1,l.z));}}}
else if(m<3.5){a=mix(.62,.09,smoothstep(1.7,2.0,p.y));sp=.5;}
else if(m<4.5){a=.02;sp=1.6;}
else if(m<5.5){a=.12;sp=.3;}
else if(m<6.5){a=.5+.16*ns(p*vec3(5.,60.,60.))-.12*smoothstep(.55,.8,ns(p*vec3(3.,14.,14.)));sp=.12;}
else if(m<7.5){a=.62;sp=.3;}
else if(m<8.5){a=.42;sp=1.2;}
else if(m<9.5){a=.44+.3*(fb(p*vec3(7.,1.,7.))-.5)+.25*(ns(p*vec3(50.,1.,50.))-.5);}
else if(m<10.5){a=.34-.12*step(.92,fract(p.x*3.));if(abs(p.x-2.6)<.75&&p.y<2.2)a=.07;}
else if(m<11.5){a=.2+.06*ns(p*vec3(4.,30.,4.));}
else a=.4+.15*ns(p*vec3(3.,40.,3.));
float df=max(dot(n,L),0.);
float sk=.5+.5*n.y;
vec3 H=normalize(L-rd);
c=a*(1.55*df*s+.62*sk*o+.12*o)+sp*pow(max(dot(n,H),0.),m>3.5&&m<4.5?90.:22.)*(.3+.7*s)*.5;
c+=.1*pow(1.-max(dot(n,-rd),0.),3.)*o;
if(m>3.5&&m<4.5){vec3 rr=reflect(rd,n);c+=.5*smoothstep(.3,.75,rr.y)*smoothstep(.5,.0,abs(rr.x+.2));}
c=mix(c,.9,1.-exp(-max(t-7.5,0.)*.13));
}
c=c*1.12;c=c/(1.+.28*c);c=pow(clamp(c,0.,1.),.86);
oC=vec4(vec3(c),1.);
}`

const compile = (g) => {
  const shader = (type, text) => { const s = g.createShader(type); g.shaderSource(s, text); g.compileShader(s); return s }
  const p = g.createProgram()
  g.attachShader(p, shader(g.VERTEX_SHADER, vert))
  g.attachShader(p, shader(g.FRAGMENT_SHADER, frag))
  g.linkProgram(p)
  return p
}

export function camera() {
  const canvas = document.createElement('canvas')
  const g = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false })
  if (!g) return null
  const parallel = g.getExtension('KHR_parallel_shader_compile')
  const program = compile(g)
  let u
  const ready = () => !parallel || g.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)
  const open = () => {
    if (u) return true
    if (!g.getProgramParameter(program, g.LINK_STATUS)) return false
    g.useProgram(program)
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer())
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW)
    const a = g.getAttribLocation(program, 'a')
    g.enableVertexAttribArray(a)
    g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0)
    u = Object.fromEntries(['uRes', 'uOff', 'uEye', 'uMate', 'uN'].map((n) => [n, g.getUniformLocation(program, n)]))
    g.uniform1i(u.uN, 170)
    g.uniform2f(u.uOff, 0, 0)
    return true
  }
  const expose = (w, h, eye, mate, part = 1) => {
    canvas.width = w
    canvas.height = h
    g.viewport(0, 0, w, h)
    g.enable(g.SCISSOR_TEST)
    g.scissor(0, 0, Math.ceil(w * part), h)
    g.uniform2f(u.uRes, w, h)
    g.uniform1f(u.uEye, eye)
    g.uniform1f(u.uMate, mate)
    g.drawArrays(g.TRIANGLES, 0, 3)
    const px = new Uint8Array(w * h * 4)
    g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, px)
    return px
  }
  const speed = () => { const t = performance.now(); expose(96, 96, 0.16, 0); return performance.now() - t }
  const close = () => g.getExtension('WEBGL_lose_context')?.loseContext()
  return { ready, open, expose, speed, close }
}

const TONES = [[0, 24, 13, 9], [0.22, 74, 42, 26], [0.46, 142, 95, 56], [0.72, 211, 172, 116], [1, 246, 229, 190]]
const LUT = Array.from({ length: 256 }, (_, i) => {
  const v = i / 255, k = Math.max(1, TONES.findIndex((t) => t[0] >= v)), a = TONES[k - 1], b = TONES[k], f = (v - a[0]) / (b[0] - a[0])
  return [1, 2, 3].map((c) => a[c] + (b[c] - a[c]) * f)
})

export function print(target, px, w, h, seed) {
  const g = target.getContext('2d'), W = target.width, H = target.height
  const small = document.createElement('canvas')
  small.width = w
  small.height = h
  const s = small.getContext('2d'), im = s.createImageData(w, h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, v = px[((h - 1 - y) * w + x) * 4] / 255
    const dx = (x / w - 0.5) * 2, dy = (y / h - 0.5) * 2, d = dx * dx * 0.8 + dy * dy * 0.75
    const edge = Math.min(1, Math.max(0, (d - 0.62) * 1.1))
    const t = LUT[Math.max(0, Math.min(255, Math.round((v + (0.8 - v) * edge * 0.42) * 255)))]
    im.data[i] = t[0]; im.data[i + 1] = t[1]; im.data[i + 2] = t[2]; im.data[i + 3] = 255
  }
  s.putImageData(im, 0, 0)
  g.imageSmoothingQuality = 'high'
  g.filter = `blur(${Math.max(0.4, (W / w) * 0.45)}px)`
  g.drawImage(small, -2, -2, W + 4, H + 4)
  g.filter = 'none'
  let r = seed
  const next = () => { r = (r * 16807) % 2147483647; return r / 2147483647 }
  const all = g.getImageData(0, 0, W, H)
  for (let i = 0; i < all.data.length; i += 4) { const n = (next() + next() - 1) * 15; all.data[i] += n; all.data[i + 1] += n; all.data[i + 2] += n * 0.8 }
  g.putImageData(all, 0, 0)
  for (let i = 0; i < 26; i++) {
    const x = next() * W, y = next() * H, q = (0.6 + next() * 2.6) * (W / 600)
    g.fillStyle = next() > 0.4 ? 'rgba(250,236,200,0.6)' : 'rgba(60,30,14,0.45)'
    g.beginPath()
    g.ellipse(x, y, q, q * (0.5 + next() * 0.6), next() * 3, 0, 7)
    g.fill()
  }
  g.strokeStyle = 'rgba(252,240,208,0.42)'
  for (let i = 0; i < 5; i++) {
    const x = next() * W, y = next() * H, l = (0.05 + next() * 0.16) * H, a = 1.2 + next() * 0.7
    g.lineWidth = (0.5 + next() * 0.7) * (W / 600)
    g.beginPath()
    g.moveTo(x, y)
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 4, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l)
    g.stroke()
  }
}
