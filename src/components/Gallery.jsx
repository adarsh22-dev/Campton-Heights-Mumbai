import { useCallback, useEffect, useRef, useState } from 'react'
import { GALLERY, VIDEO_TOUR } from '../data/project'
import { asset } from '../utils'

const CATS = ['All', ...new Set(GALLERY.map(g => g.category))]

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [idx, setIdx] = useState(-1)
  const dlgRef = useRef(null)
  const trackRef = useRef(null)

  const slide = dir => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('.gal-item')
    const step = card ? card.offsetWidth + 12 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const items = GALLERY.filter(g => cat === 'All' || g.category === cat)
  const open = idx >= 0

  useEffect(() => {
    const dlg = dlgRef.current
    if (!dlg) return
    if (open && !dlg.open) dlg.showModal()
    if (!open && dlg.open) dlg.close()
  }, [open])

  const step = useCallback(
    d => setIdx(i => (i + d + items.length) % items.length),
    [items.length]
  )

  useEffect(() => {
    if (!open) return
    const onKey = e => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step])

  const item = items[idx]

  return (
    <section id="gallery" className="band alt">
      <div className="in">
        <p className="eyebrow">Gallery</p>
        <h2>Images and walkthrough</h2>
        <p className="lead">Building visuals, interiors and construction imagery. Tiles marked â€œImage coming soonâ€ are placeholders for verified project photos.</p>

        <div className="tabs" role="group" aria-label="Gallery categories">
          {CATS.map(c => (
            <button key={c} aria-pressed={c === cat} onClick={() => { setCat(c); setIdx(-1) }}>
              {c}
            </button>
          ))}
        </div>

        <div className="gal-slider">
          <button className="round gal-arrow prev" onClick={() => slide(-1)} aria-label="Previous images">
            ‹
          </button>
          <div className="gal-grid" ref={trackRef}>
          {items.map((g, i) => (
            <button
              key={g.title + i}
              className={'gal-item' + (g.placeholder ? ' ph' : '')}
              onClick={() => !g.placeholder && setIdx(i)}
              disabled={g.placeholder}
              aria-label={g.placeholder ? `${g.title}, image coming soon` : `Open ${g.title}`}
            >
              {g.placeholder ? (
                <span className="gal-ph">
                  <b>{g.title}</b>
                  <em>Image coming soon</em>
                </span>
              ) : (
                <>
                  <img src={asset(g.src)} alt={g.title} loading="lazy" decoding="async" />
                  <span className="gal-cap">{g.title}</span>
                </>
              )}
            </button>
          ))}
          </div>
          <button className="round gal-arrow next" onClick={() => slide(1)} aria-label="Next images">
            ›
          </button>
        </div>

        {VIDEO_TOUR.url ? (
          <div className="video-wrap">
            <h3>Video walkthrough</h3>
            <video src={VIDEO_TOUR.url} poster={asset(VIDEO_TOUR.poster)} controls preload="metadata" playsInline />
          </div>
        ) : (
          <p className="note small">Video walkthrough: placeholder until a verified walkthrough video is supplied.</p>
        )}

        <dialog className="lb" ref={dlgRef} onClose={() => setIdx(-1)} onCancel={() => setIdx(-1)}>
          {item && (
            <>
              <button className="round lbr" onClick={() => step(-1)} aria-label="Previous image">
                â€¹
              </button>
              <figure>
                <img src={asset(item.src)} alt={item.title} />
                <figcaption>
                  {item.title} <span>({item.category})</span>
                </figcaption>
              </figure>
              <button className="round lbr" onClick={() => step(1)} aria-label="Next image">
                â€º
              </button>
              <button className="round lbx" onClick={() => setIdx(-1)} aria-label="Close gallery">
                Ã—
              </button>
            </>
          )}
        </dialog>
      </div>
    </section>
  )
}

