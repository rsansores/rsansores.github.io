/** A velvet curtain, drawn by one fragment shader over the element behind it. */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `
precision highp float;
uniform vec2 R; uniform float T, O, S, V, D; uniform vec3 M;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
vec3 velvet(float w){
  float a=w*6.28318, hgt=.5+.5*sin(a), sl=cos(a);
  vec3 c=mix(vec3(.13,.008,.022),vec3(.70,.045,.075),hgt*hgt*.85+.08);
  c*=.72+.42*sl;
  c+=vec3(1.,.30,.24)*pow(max(sl,0.),5.)*hgt*.30;
  return c;
}
vec3 gold(float x){float s=.5+.5*sin(x);return mix(vec3(.45,.22,.03),vec3(1.,.78,.30),s);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float y=px.y/R.y;
  float right=step(R.x*.5,px.x);
  float x=mix(px.x,R.x-px.x,right);
  float seed=right*17.;
  // The hem trails behind the rail, as cloth does.
  float o=clamp(O*1.4-.4*y,0.,1.); o=o*o*(3.-2.*o);
  float tie=exp(-pow((y-.60)/.17,2.));
  float gathered=S*(1.22-.72*tie+.10*sin(y*7.+T*.35+seed));
  float edge=mix(R.x*.5+2.,gathered,o)+sin(y*5.-T*.9+seed)*7.*y*(1.-abs(2.*o-1.)*.6);
  vec4 col=vec4(0.);
  float u=x/edge;
  float md=exp(-dot(px-M.xy,px-M.xy)/(150.*150.*D*D));
  if(x<edge){
    float folds=S>R.x*.09?8.:5.;
    float w=u*folds+(n1(u*7.+seed)-.5)*1.3+sin(y*3.1+T*.55+u*6.+seed)*.09*(.3+y)+M.z*md;
    w+=o*tie*.25*sin(u*9.);
    vec3 c=velvet(w);
    c*=.62+.38*smoothstep(0.,.25,u);
    c*=1.-.45*o*tie*(1.-u)*.8;
    c*=mix(.62,1.06,smoothstep(.0,.35,y))*mix(1.,.72,smoothstep(.72,1.,y));
    float trim=(edge-x)/D;
    if(trim<9.) c=gold(px.y/D*1.1)*(.5+.5*smoothstep(0.,4.,trim));
    float hem=(R.y-px.y)/D;
    if(hem<16.&&hem>0.) c=gold(w*50.)*(.45+.55*smoothstep(0.,14.,hem));
    // The cord that holds it back.
    float cord=abs(y-.60)*R.y/D;
    if(o>.9&&cord<7.) c=mix(c,gold((x*.5+px.y)/D*.9)*(1.-cord/12.),smoothstep(.9,1.,o));
    col=vec4(c,clamp(edge-x,0.,1.));
  }
  if(col.a<1.){
    float sh=.62*exp(-max(x-edge,0.)/(26.*D));
    col=vec4(col.rgb*col.a,col.a+(1.-col.a)*sh);
  }
  // The valance.
  if(V>0.){
    float n=max(3.,floor(R.x/D/250.)); float k=px.x/R.x*n; float f=fract(k)-.5;
    float depth=V*(1.-.42*pow(abs(f)*2.,1.7));
    if(px.y<depth){
      float r=(px.y+V*.95*f*f*4.)/V;
      vec3 c=velvet(r*3.1+n1(k*2.)*.25+sin(T*.4+k*2.)*.02+M.z*md*.5);
      c*=.62+.5*smoothstep(0.,1.,px.y/V);
      c*=1.-.45*smoothstep(.36,.5,abs(f));
      float t=(depth-px.y)/D;
      if(t<13.) c=gold(px.x/D*1.15)*(.45+.55*smoothstep(0.,11.,t));
      if(t>13.&&t<17.) c*=.35;
      col=vec4(c,1.);
    } else col=vec4(col.rgb*(1.-.5*exp(-(px.y-depth)/(16.*D))),max(col.a,.5*exp(-(px.y-depth)/(16.*D))));
  }
  gl_FragColor=col;
}`

export interface Curtain { set(open: number): void; to(open: number, ms: number): void }

export function curtain(canvas: HTMLCanvasElement, opts: { open: number; valance: boolean }): Curtain | null {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s))
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries(['R', 'T', 'O', 'S', 'V', 'D', 'M'].map((n) => [n, gl.getUniformLocation(prog, n)]))

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let open = opts.open, visible = false, raf = 0
  let anim: { from: number; to: number; t0: number; ms: number } | null = null
  let mx = -999, my = -999, push = 0, target = 0

  const draw = (now: number) => {
    raf = 0
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr)
    if (!w || !h) return
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h) }
    if (anim) {
      const k = Math.min(1, (now - anim.t0) / anim.ms)
      open = anim.from + (anim.to - anim.from) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2)
      if (k === 1) anim = null
    }
    push += (target - push) * 0.08
    target *= 0.94
    gl.uniform2f(u.R, w, h)
    gl.uniform1f(u.T, still ? 0 : now / 1000)
    gl.uniform1f(u.O, open)
    gl.uniform1f(u.S, w * (canvas.clientWidth < 760 ? 0.055 : 0.115))
    gl.uniform1f(u.V, opts.valance ? Math.min(84, canvas.clientWidth * 0.2) * dpr : 0)
    gl.uniform1f(u.D, dpr)
    gl.uniform3f(u.M, mx * dpr, my * dpr, push)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (!still && visible) raf = requestAnimationFrame(draw)
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() }).observe(canvas)
  new ResizeObserver(kick).observe(canvas)
  if (!still) addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect()
    const x = e.clientX - r.left
    if (mx > -900) target = Math.max(-0.55, Math.min(0.55, target + (x - mx) * 0.012))
    mx = x; my = e.clientY - r.top
  }, { passive: true })
  return {
    set(v) { if (Math.abs(v - open) > 0.001) { open = v; kick() } },
    to(v, ms) { if (still) { open = v; kick(); return } anim = { from: open, to: v, t0: performance.now(), ms }; kick() },
  }
}
