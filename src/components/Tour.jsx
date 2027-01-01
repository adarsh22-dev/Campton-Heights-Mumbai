import { useEffect, useRef, useState } from 'react'
import { FLOORS } from '../data/project'
import { asset, cash, num, calm } from '../utils'

const by = Object.fromEntries(FLOORS.map(f => [f.floor, f]))
const N = FLOORS.length
const START = 0.11 /* first look: straight at the skyline, in radians from the centre of the panorama */

export default function Tour({ open, floor, onStep, onClose }) {
  const dlgRef = useRef(null)
  const viewRef = useRef(null)
  const floorRef = useRef(floor)
  floorRef.current = floor

  const st = useRef(null)
  if (!st.current) {
    st.current = {
      gl: null,
      U: {},
      cv: null,
      tex: null,
      yaw: START,
      pit: 0,
      fov: 74,
      vy: 0,
      touched: false,
      down: null,
      pts: new Map(),
      gap: 0,
      raf: 0,
      t0: 0,
      ready: '',
      flat: false,
      calm: calm(),
    }
  }
  const s = st.current

  const [tip, setTip] = useState('Loading the room')
  const [tipOn, setTipOn] = useState(true)

  /* 360 view: each screen pixel is a ray looked up in the 2:1 panorama */
  function initGL() {
    const view = viewRef.current
    const cv = document.createElement('canvas')
    const gl = cv.getContext('webgl', { antialias: false })
    if (!gl) return false
    const sh = (t, c) => {
      const o = gl.createShader(t)
      gl.shaderSource(o, c)
      gl.compileShader(o)
      return o
    }
    const p = gl.createProgram()
    gl.attachShader(
      p,
      sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}')
    )
    gl.attachShader(
      p,
      sh(
        gl.FRAGMENT_SHADER,
        `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 k;uniform float y,p;
  void main(){vec3 d=normalize(vec3(v*k,1.));float c=cos(p),s=sin(p);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
  gl_FragColor=texture2D(t,vec2(fract(.5+(atan(d.x,d.z)+y)/6.2831853),.5-asin(clamp(d.y,-1.,1.))/3.1415927));}`
      )
    )
    gl.bindAttribLocation(p, 0, 'a')
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false
    gl.useProgram(p)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    for (const n of ['k', 'y', 'p']) s.U[n] = gl.getUniformLocation(p, n)
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    for (const [a, b] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ])
      gl.texParameteri(gl.TEXTURE_2D, a, b)
    s.gl = gl
    s.cv = cv
    s.tex = tex
    view.append(cv)
    return true
  }

  function goFlat(src) {
    s.flat = true
    if (s.cv) s.cv.style.display = 'none'
    const view = viewRef.current
    if (view) {
      view.style.backgroundImage = `url("${asset(src)}")`
      view.style.backgroundSize = 'auto 150%'
    }
  }

  async function load() {
    const src = by[floorRef.current].interior
    if (src === s.ready) return
    s.ready = src
    setTip('Loading the room')
    setTipOn(true)
    const im = new Image()
    im.onload = () => {
      if (src !== s.ready) return
      setTip('Drag to look around')
      try {
        if (!s.gl && !initGL()) throw 0
        const gl = s.gl
        const m = gl.getParameter(gl.MAX_TEXTURE_SIZE)
        let t = im
        if (im.width > m) {
          t = document.createElement('canvas')
          t.width = m
          t.height = m / 2
          t.getContext('2d').drawImage(im, 0, 0, m, m / 2)
        }
        gl.bindTexture(gl.TEXTURE_2D, s.tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, t)
      } catch {
        goFlat(src)
      }
    }
    im.onerror = () => {
      s.ready = ''
      setTip('The interior picture could not load')
    }
    im.src = asset(src)
  }

  function frame() {
    s.raf = requestAnimationFrame(frame)
    if (!s.down) {
      s.yaw += s.vy
      s.vy *= 0.94
      if (!s.touched && !s.calm) s.yaw = START + 0.1 * Math.sin((performance.now() - s.t0) / 5200)
    }
    const view = viewRef.current
    if (!view) return
    const W = view.clientWidth
    const H = view.clientHeight
    const lim = Math.max(0, ((58 - s.fov / 2) * Math.PI) / 180)
    s.pit = Math.max(-lim, Math.min(lim, s.pit))
    if (s.flat) {
      view.style.backgroundPosition = `${W / 2 - (0.5 + s.yaw / 6.2832) * 3 * H}px ${50 - s.pit * 60}%`
      return
    }
    if (!s.gl || !s.cv) return
    const gl = s.gl
    const cv = s.cv
    const q = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.round(W * q)
    const h = Math.round(H * q)
    if (cv.width !== w || cv.height !== h) {
      cv.width = w
      cv.height = h
      gl.viewport(0, 0, w, h)
    }
    const k = Math.tan((s.fov * Math.PI) / 360)
    gl.uniform2f(s.U.k, (k * W) / H, k)
    gl.uniform1f(s.U.y, s.yaw)
    gl.uniform1f(s.U.p, s.pit)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const used = () => {
    s.touched = true
    setTipOn(false)
  }

  const zoom = d => {
    used()
    s.fov = Math.max(48, Math.min(85, s.fov + d))
  }

  const span = () => {
    const [a, b] = [...s.pts.values()]
    return Math.hypot(a.x - b.x, a.y - b.y)
  }

  useEffect(() => {
    const view = viewRef.current
    if (!view) return

    const onDown = e => {
      view.setPointerCapture(e.pointerId)
      s.pts.set(e.pointerId, { x: e.clientX, y: e.clientY })
      s.down = { x: e.clientX, y: e.clientY }
      if (s.pts.size === 2) s.gap = span()
      s.vy = 0
      used()
    }

    const onMove = e => {
      if (!s.pts.has(e.pointerId)) return
      s.pts.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (s.pts.size === 2) {
        const g = span()
        if (s.gap && g) zoom((s.gap / g - 1) * s.fov)
        s.gap = g
        s.vy = 0
        return
      }
      const r = (s.fov * Math.PI) / 180 / view.clientHeight
      const dx = e.clientX - s.down.x
      s.yaw -= dx * r
      s.pit += (e.clientY - s.down.y) * r
      s.vy = -dx * r * 0.7
      s.down = { x: e.clientX, y: e.clientY }
    }

    const onUp = e => {
      s.pts.delete(e.pointerId)
      if (s.pts.size) {
        const [p] = s.pts.values()
        s.down = { ...p }
        s.vy = 0
      } else {
        s.down = null
        if (s.calm) s.vy = 0
      }
    }

    const onWheel = e => {
      e.preventDefault()
      zoom(Math.sign(e.deltaY) * 3)
    }

    const onKey = e => {
      const a = {
        ArrowLeft: [-0.12, 0],
        ArrowRight: [0.12, 0],
        ArrowUp: [0, 0.08],
        ArrowDown: [0, -0.08],
      }[e.key]
      if (a) {
        e.preventDefault()
        used()
        s.yaw += a[0]
        s.pit += a[1]
      } else if (e.key === '+' || e.key === '=') zoom(-7)
      else if (e.key === '-') zoom(7)
    }

    view.addEventListener('pointerdown', onDown)
    view.addEventListener('pointermove', onMove)
    view.addEventListener('pointerup', onUp)
    view.addEventListener('pointercancel', onUp)
    view.addEventListener('wheel', onWheel, { passive: false })
    view.addEventListener('keydown', onKey)
    return () => {
      view.removeEventListener('pointerdown', onDown)
      view.removeEventListener('pointermove', onMove)
      view.removeEventListener('pointerup', onUp)
      view.removeEventListener('pointercancel', onUp)
      view.removeEventListener('wheel', onWheel)
      view.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    const dlg = dlgRef.current
    if (!dlg) return
    if (open) {
      if (!dlg.open) {
        try {
          dlg.showModal()
        } catch {
          dlg.setAttribute('open', '')
        }
      }
      s.pit = 0
      s.vy = 0
      s.yaw = START
      s.t0 = performance.now() + 380
      s.touched = false
      s.fov = window.innerWidth < 600 ? 80 : 74
      setTipOn(true)
      setTip(by[floorRef.current].interior === s.ready ? 'Drag to look around' : 'Loading the room')
      cancelAnimationFrame(s.raf)
      s.raf = requestAnimationFrame(frame)
      requestAnimationFrame(() => dlg.classList.add('show'))
      viewRef.current?.focus({ preventScroll: true })
    } else {
      dlg.classList.remove('show')
      if (dlg.open) dlg.close()
      cancelAnimationFrame(s.raf)
      s.pts.clear()
      s.down = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (open) load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, floor])

  useEffect(() => () => cancelAnimationFrame(s.raf), [])

  const f = by[floor]

  return (
    <dialog id="tour" ref={dlgRef} aria-label="360 degree view inside the apartment" onClose={() => onClose()}>
      <div
        id="view"
        ref={viewRef}
        tabIndex={0}
        role="img"
        aria-label="Living room with kitchen, dining table, sofa and balcony. Drag or use arrow keys to look around"
      />
      <span id="tip" style={{ opacity: tipOn ? 1 : 0 }}>
        {tip}
      </span>
      <button id="shut" onClick={() => dlgRef.current?.close()}>
        Back to tower
      </button>
      <div id="bar">
        <div style={{ display: 'block' }}>
          <h2 id="tf">Floor {floor}</h2>
          <p id="tt">
            {f.type}, {num(f.homeSize)} sq ft, {cash(f.price)}
          </p>
        </div>
        <div>
          <button className="round" id="tdn" aria-label="One floor down" disabled={floor === 1} onClick={() => onStep(-1)}>
            ↓
          </button>
          <button className="round" id="tup" aria-label="One floor up" disabled={floor === N} onClick={() => onStep(1)}>
            ↑
          </button>
          <button className="round" id="zo" aria-label="Zoom out" onClick={() => zoom(7)}>
            −
          </button>
          <button className="round" id="zi" aria-label="Zoom in" onClick={() => zoom(-7)}>
            +
          </button>
        </div>
      </div>
    </dialog>
  )
}
