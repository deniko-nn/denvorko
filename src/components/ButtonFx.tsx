import { useEffect } from 'react'
import { isMotionOff } from '../animations/motion'

/**
 * WebGL-заливка главных кнопок. Один общий canvas на всю страницу: при наведении мыши он
 * встаёт внутрь кнопки `.btn-primary` и рисует жёлтую жидкую волну, которая заливает кнопку слева направо.
 * Текст остаётся обычным HTML. Без WebGL, на тач-экранах, при reduced-motion и при выключенных анимациях
 * работает прежняя CSS-заливка.
 */
const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }'
const FRAG = `precision mediump float;
uniform vec2 uRes; uniform float uTime; uniform float uProg; uniform vec2 uMouse;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; uv.y = 1.0 - uv.y;
  float aspect = uRes.x / uRes.y;
  // край заливки: волнистый, с рваными полосками
  float band = floor(uv.y * 9.0);
  float tear = (h(vec2(band, floor(uTime * 12.0))) - 0.5) * 0.05 * sin(uProg * 3.14159);
  float wave = sin(uv.y * 11.0 + uTime * 4.0) * 0.03 + sin(uv.y * 23.0 - uTime * 3.0) * 0.015;
  float edge = uProg * 1.16 - 0.08 + wave * sin(uProg * 3.14159) + tear;
  float mask = 1.0 - smoothstep(edge - 0.012, edge + 0.012, uv.x);
  // «жидкая» яркость внутри
  float n = sin(uv.x * 9.0 * aspect * 0.35 + uTime * 2.2 + sin(uv.y * 7.0 + uTime)) * 0.5 + 0.5;
  vec3 a = vec3(1.0, 0.882, 0.102);   // #ffe11a
  vec3 b = vec3(1.0, 0.95, 0.45);
  vec3 col = mix(a, b, n * 0.55);
  // блик у курсора
  float d = distance(vec2(uv.x * aspect, uv.y), vec2(uMouse.x * aspect, uMouse.y));
  col += vec3(0.25, 0.22, 0.06) * exp(-d * 4.5);
  // светлая кромка у фронта
  col += vec3(0.3) * smoothstep(0.05, 0.0, abs(uv.x - edge)) * mask;
  gl_FragColor = vec4(col * mask, mask);
}`

export function ButtonFx() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let canvas: HTMLCanvasElement | null = null
    let gl: WebGLRenderingContext | null = null
    let loc: Record<string, WebGLUniformLocation | null> = {}
    let target: HTMLElement | null = null
    let prog = 0
    let goal = 0
    let raf = 0
    let last = 0
    let time = 0
    const mouse = { x: 0.1, y: 0.5 }

    const init = () => {
      canvas = document.createElement('canvas')
      canvas.setAttribute('aria-hidden', 'true')
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none'
      gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
      if (!gl) { canvas = null; return false }
      const sh = (t: number, s: string) => { const o = gl!.createShader(t)!; gl!.shaderSource(o, s); gl!.compileShader(o); return o }
      const pr = gl.createProgram()!
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT))
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(pr)
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; canvas = null; return false }
      gl.useProgram(pr)
      const buf = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      const a = gl.getAttribLocation(pr, 'p')
      gl.enableVertexAttribArray(a)
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      loc = { uRes: gl.getUniformLocation(pr, 'uRes'), uTime: gl.getUniformLocation(pr, 'uTime'), uProg: gl.getUniformLocation(pr, 'uProg'), uMouse: gl.getUniformLocation(pr, 'uMouse') }
      return true
    }

    const frame = (now: number) => {
      raf = 0
      if (!gl || !canvas || !target) return
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016
      last = now
      time += dt
      const speed = goal > prog ? 2.6 : 3.4
      prog += Math.sign(goal - prog) * Math.min(Math.abs(goal - prog), dt * speed)
      const r = target.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr))
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      gl.viewport(0, 0, w, h)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(loc.uRes, w, h)
      gl.uniform1f(loc.uTime, time)
      gl.uniform1f(loc.uProg, prog)
      gl.uniform2f(loc.uMouse, mouse.x, mouse.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (goal === 0 && prog <= 0) { canvas.remove(); target = null; return }
      raf = requestAnimationFrame(frame)
    }

    const start = (btn: HTMLElement) => {
      if (isMotionOff()) return
      if (!canvas && !init()) return
      if (target !== btn) {
        canvas!.remove()
        btn.appendChild(canvas!)
        target = btn
        prog = 0
      }
      goal = 1
      if (!raf) { last = 0; raf = requestAnimationFrame(frame) }
    }

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const btn = (e.target as Element).closest?.('.btn-primary') as HTMLElement | null
      if (btn) start(btn)
    }
    const onOut = (e: PointerEvent) => {
      const btn = (e.target as Element).closest?.('.btn-primary')
      if (btn && btn === target && !btn.contains(e.relatedTarget as Node)) goal = 0
    }
    const onMove = (e: PointerEvent) => {
      if (!target) return
      const r = target.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) / Math.max(r.width, 1)
      mouse.y = (e.clientY - r.top) / Math.max(r.height, 1)
    }

    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerout', onOut)
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      document.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      canvas?.remove()
    }
  }, [])

  return null
}
