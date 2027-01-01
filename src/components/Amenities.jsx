import { AMENITIES } from '../data/project'

const ICONS = {
  pool: 'M4 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M4 21c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M8 13V5a2 2 0 0 1 4 0M14 13V5a2 2 0 0 1 4 0',
  gym: 'M6 7v10M18 7v10M4 10h2v4H4zM18 10h2v4h-2zM6 12h12',
  club: 'M4 10h16M5 10v9h14v-9M9 10V6a3 3 0 0 1 6 0v4',
  garden: 'M12 21V11M12 11c0-4 3-6 6-6 0 4-2 6-6 6zm0 4c0-3-2-5-5-5 0 3 2 5 5 5z',
  play: 'M6 20v-6h12v6M8 14V9a4 4 0 0 1 8 0v5M10 20v-4h4v4',
  games: 'M6 8h12a3 3 0 0 1 3 3l-1 6a2 2 0 0 1-3 1l-2-2H9l-2 2a2 2 0 0 1-3-1L3 11a3 3 0 0 1 3-3zM8 11v3M6.5 12.5h3M15.5 11.5h.01M17 13h.01',
  track: 'M4 14c3-6 6-6 8 0s5 6 8 0M4 19h16',
  hall: 'M4 20V8l8-4 8 4v12M9 20v-6h6v6',
  shield: 'M12 21s7-3 7-9V5l-7-3-7 3v7c0 6 7 9 7 9zM9 12l2 2 4-4',
  parking: 'M5 20V4h7a4 4 0 0 1 0 8H5',
}

export default function Amenities() {
  return (
    <section id="amenities" className="band alt">
      <div className="in">
        <p className="eyebrow">Amenities</p>
        <h2>Everyday comforts, thoughtfully planned</h2>
        <p className="lead">
          A full suite of lifestyle amenities for residents. Availability of each amenity is to be confirmed by the
          developer before publishing.
        </p>
        <div className="amen-grid">
          {AMENITIES.map(a => (
            <article key={a.name} className="amen-card">
              <span className="ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={ICONS[a.icon]} />
                </svg>
              </span>
              <h3>{a.name}</h3>
              <p>{a.detail}</p>
              {a.status === 'placeholder' && <em className="tag">To verify</em>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
