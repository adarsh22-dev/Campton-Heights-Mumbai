import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PROJECT, FLOORS, BUILDING } from '../data/project'
import { asset, num, cash, left, calm } from '../utils'

const N = FLOORS.length
const by = Object.fromEntries(FLOORS.map(f => [f.floor, f]))
const sl = BUILDING.slabs

/* Tower position comes from BUILDING in data/project.js: every floor has its own measured height */
const IMG = {
  w: BUILDING.width,
  h: BUILDING.height,
  x: BUILDING.left,
  r: BUILDING.right,
  top: sl[0],
  bottom: sl[N],
}

const yOf = f => sl[N - f]
const hOf = f => sl[N - f + 1] - sl[N - f]
const mid = f => yOf(f) + hOf(f) / 2
const pct = (v, m) => (v / m) * 100 + '%'

export default function Hero({ cur, onPick, tourOpen, onEnter }) {
  const heroRef = useRef(null)
  const stageRef = useRef(null)
  const picRef = useRef(null)
  const cardRef = useRef(null)
  const leadRef = useRef(null)
  const hitRef = useRef(null)
  const tapped = useRef(0)
  const timer = useRef(0)

  const [layout, setLayout] = useState({ s: 0, x: 0, y: 0, W: 0, H: 0 })

  const f = by[cur]

  const place = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    const W = stage.clientWidth
    const H = stage.clientHeight
    const s = Math.max(W / IMG.w, H / IMG.h)
    const clamp = (v, m) => Math.max(0, Math.min(m, v))
    const want = window.innerWidth < 600 ? ((IMG.x + IMG.r) / 2) * s - W / 2 : IMG.r * s + 350 - W
    const next = {
      s,
      x: clamp(want, IMG.w * s - W),
      y: clamp(16 * s, IMG.h * s - H),
      W,
      H,
    }
    setLayout(prev =>
      prev.s === next.s && prev.x === next.x && prev.y === next.y && prev.W === next.W && prev.H === next.H
        ? prev
        : next
    )
  }, [])

  useEffect(() => {
    place()
    const ro = new ResizeObserver(place)
    ro.observe(stageRef.current)
    document.fonts?.ready.then(place)
    return () => ro.disconnect()
  }, [place])

  useLayoutEffect(() => {
    const { s, x, y } = layout
    if (!s) return
    const pic = picRef.current
    const card = cardRef.current
    const lead = leadRef.current
    const stage = stageRef.current
    if (pic) {
      pic.style.width = IMG.w * s + 'px'
      pic.style.height = IMG.h * s + 'px'
      pic.style.left = -x + 'px'
      pic.style.top = -y + 'px'
    }
    heroRef.current?.style.setProperty('--tl', IMG.x * s - x + 'px')
    const right = IMG.r * s - x
    const yMid = mid(cur) * s - y
    if (card) {
      if (window.innerWidth >= 600) {
        const t = stage.offsetTop
        const H = stage.clientHeight
        const h = card.offsetHeight
        card.style.left = Math.min(right + 34, window.innerWidth - card.offsetWidth - 14) + 'px'
        card.style.top = t + Math.max(t ? 14 : 78, Math.min(H - h - 18, yMid - h / 2)) + 'px'
      } else {
        card.style.left = ''
        card.style.top = ''
      }
    }
    if (lead) {
      lead.style.left = right - 6 + 'px'
      lead.style.width = '40px'
      lead.style.top = yMid - 1 + 'px'
    }
  }, [layout, cur])

  useEffect(() => {
    if (!tourOpen) picRef.current?.classList.remove('in')
  }, [tourOpen])

  useEffect(() => () => clearTimeout(timer.current), [])

  const choose = useCallback(
    n => {
      n = Math.max(1, Math.min(N, n))
      if (n !== cur) onPick(n)
      return n
    },
    [cur, onPick]
  )

  const goInside = () => {
    if (tourOpen) return
    const pic = picRef.current
    if (pic) {
      pic.style.setProperty('--ox', (((IMG.x + IMG.r) / 2) / IMG.w) * 100 + '%')
      pic.style.setProperty('--oy', (mid(cur) / IMG.h) * 100 + '%')
      pic.classList.add('in')
    }
    timer.current = setTimeout(() => onEnter(), calm() ? 0 : 380)
  }

  const at = e => {
    const r = hitRef.current.getBoundingClientRect()
    const y = IMG.top + ((e.clientY - r.top) / r.height) * (IMG.bottom - IMG.top)
    let i = 0
    while (i < N - 1 && y >= sl[i + 1]) i++
    return N - i
  }

  const onHitMove = e => {
    if (e.pointerType === 'mouse' && !tourOpen) choose(at(e))
  }

  /* touch: first tap lights the floor, second tap on it opens the room */
  const onHitClick = e => {
    const n = at(e)
    const again = tapped.current === n
    choose(n)
    tapped.current = n
    if (e.pointerType !== 'touch' || again) goInside()
  }

  const onHitKey = e => {
    const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key]
    if (d) {
      e.preventDefault()
      choose(cur + d)
      tapped.current = cur + d
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      goInside()
    }
  }

  const step = d => {
    const n = choose(cur + d)
    tapped.current = n
  }

  const facts = [
    ['Location', PROJECT.location],
    ['Builder', PROJECT.builder],
    ['Possession', PROJECT.possession],
  ].filter(a => a[1])

  const w = IMG.r - IMG.x
  const glow = l => ({
    left: pct(l, IMG.w),
    top: pct(yOf(f.floor) + hOf(f.floor) * 0.25, IMG.h),
    width: pct(w * 0.38, IMG.w),
    height: pct(hOf(f.floor) * 0.6, IMG.h),
  })

  return (
    <section id="hero" ref={heroRef}>
      <nav aria-label="Main">
        <a href="#hero">{PROJECT.name}</a>
        <a href="#homes">Homes</a>
        <a href="#floors">Floors</a>
        <a href="#enquire">Enquire</a>
      </nav>
      <div id="intro">
        <h1>{PROJECT.name}</h1>
        <p>Pick a floor on the tower, then step inside and look around.</p>
        <dl id="facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <small>
          Artistic impression.
          <span className="sample"> Sample sizes, prices and availability.</span>
        </small>
      </div>
      <div id="stage" ref={stageRef}>
        <div
          id="pic"
          ref={picRef}
          style={{ '--lit': `url("${asset(BUILDING.lit)}")` }}
        >
          <img
            src={asset(BUILDING.evening)}
            id="eve"
            alt="Campton Heights in the evening with the Dubai skyline behind it"
            draggable="false"
          />
          {FLOORS.map(floor => {
            const y = yOf(floor.floor)
            const t = hOf(floor.floor)
            return (
              <div key={floor.floor} className={'fl' + (floor.floor === cur ? ' on' : '')}>
                <b style={glow(IMG.x + w * 0.035)} />
                <b style={glow(IMG.r - w * 0.415)} />
                <i
                  style={{
                    clipPath: `inset(${pct(y, IMG.h)} ${pct(IMG.w - IMG.r, IMG.w)} ${pct(IMG.h - y - t, IMG.h)} ${pct(IMG.x, IMG.w)})`,
                  }}
                />
              </div>
            )
          })}
          <div
            id="hit"
            ref={hitRef}
            role="slider"
            tabIndex={0}
            aria-label="Choose a floor. Press Enter to look inside"
            aria-valuemin="1"
            aria-valuemax={N}
            aria-valuenow={cur}
            aria-valuetext={`Floor ${cur}, ${f.type}, ${left(f)}`}
            style={{
              left: (IMG.x / IMG.w) * 100 + '%',
              top: (IMG.top / IMG.h) * 100 + '%',
              width: ((IMG.r - IMG.x) / IMG.w) * 100 + '%',
              height: ((IMG.bottom - IMG.top) / IMG.h) * 100 + '%',
            }}
            onPointerMove={onHitMove}
            onClick={onHitClick}
            onKeyDown={onHitKey}
          />
        </div>
        <div id="shade" />
        <div id="lead" ref={leadRef} />
      </div>
      <aside id="card" ref={cardRef} aria-live="polite">
        <header>
          <h2 id="cf">Floor {cur}</h2>
          <button className="round" id="dn" aria-label="One floor down" disabled={cur === 1} onClick={() => step(-1)}>
            ↓
          </button>
          <button className="round" id="up" aria-label="One floor up" disabled={cur === N} onClick={() => step(1)}>
            ↑
          </button>
        </header>
        <div id="cb" key={cur}>
          <div className="pop">
            <p className="t">{f.type}</p>
            <dl>
              <div>
                <dt>Total floor size</dt>
                <dd>{num(f.floorSize)} sq ft</dd>
              </div>
              <div>
                <dt>Each home</dt>
                <dd>{num(f.homeSize)} sq ft</dd>
              </div>
              <div>
                <dt>Homes</dt>
                <dd>{left(f)}</dd>
              </div>
            </dl>
            <p className="p">
              <span>{f.homes > 1 ? 'Price per home from' : 'Price'}</span>
              {cash(f.price)}
            </p>
          </div>
        </div>
        <button className="gold" id="go" onClick={goInside}>
          Look inside
        </button>
      </aside>
    </section>
  )
}
