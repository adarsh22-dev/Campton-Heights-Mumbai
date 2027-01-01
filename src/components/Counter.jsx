import { useEffect, useRef, useState } from 'react'
import { calm } from '../utils'

export default function Counter({ to, suffix = '', label }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (calm()) {
      setN(to)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      entries => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const dur = 1400
        const tick = now => {
          const p = Math.min(1, (now - t0) / dur)
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])

  return (
    <div className="counter" ref={ref}>
      <b>
        {n.toLocaleString('en-US')}
        {suffix}
      </b>
      <span>{label}</span>
    </div>
  )
}
