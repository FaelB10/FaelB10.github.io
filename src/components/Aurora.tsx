import { useEffect, useRef } from 'react'

// Fond animé façon « Aurora » (React Bits), réécrit en WebGL brut pour éviter une dépendance.
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`
const FRAG = `
precision highp float;
uniform vec2 r; uniform float t;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y);
}
// Un rideau d'aurore : bord bas net, traîne qui s'efface vers le haut, rayons verticaux.
float curtain(vec2 uv, float base, float seed, float speed){
  float x = uv.x * 2.2;
  float y0 = base + (n(vec2(x*0.9 + t*speed + seed, seed)) - 0.5) * 0.32;
  float d = uv.y - y0;
  float shape = d > 0.0 ? exp(-d * 4.5) : exp(d * 30.0);
  float rays = 0.35 + 0.65 * n(vec2(x * 14.0 + t * speed * 3.0 + seed, 0.5));
  return shape * rays;
}
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  float a1 = curtain(uv, 0.58, 0.0, 0.05);
  float a2 = curtain(uv, 0.72, 7.3, -0.035) * 0.6;
  vec3 c = vec3(0.0, 0.9, 0.46) * a1 + vec3(0.0, 0.62, 0.55) * a2;
  float a = clamp((a1 + a2) * 0.5, 0.0, 0.6) * smoothstep(0.05, 0.5, uv.y);
  gl_FragColor = vec4(c * a, a); // alpha prémultiplié : le fond de la page reste visible
}`

export default function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return // pas de WebGL : le fond reste uni
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    const prog = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      gl.attachShader(prog, s)
    }
    gl.linkProgram(prog)
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')

    const resize = () => {
      // Demi-résolution : le flou de l'aurore ne demande pas plus, et le GPU reste au repos.
      canvas.width = Math.max(1, canvas.clientWidth / 2)
      canvas.height = Math.max(1, canvas.clientHeight / 2)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uR, canvas.width, canvas.height)
    }
    const draw = (ms: number) => {
      gl.uniform1f(uT, ms / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    let raf = 0
    let visible = true
    const loop = (ms: number) => {
      draw(ms)
      if (visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }

    resize()
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(12000) })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) start() })
    const onVis = () => { if (!document.hidden && visible && !reduce) start() }

    if (reduce) draw(12000) // une image fixe
    else { io.observe(canvas); document.addEventListener('visibilitychange', onVis) }
    canvas.style.opacity = '1'

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1500ms]"
    />
  )
}
