import { LOCATION } from '../data/project'

export default function Location() {
  const q = encodeURIComponent(LOCATION.mapQuery)
  return (
    <section id="location" className="band">
      <div className="in">
        <p className="eyebrow">Location &amp; connectivity</p>
        <h2>Well connected</h2>
        <p className="lead">{LOCATION.intro}</p>

        <div className="loc-grid">
          <div className="map-wrap">
            <iframe
              title={`Map showing the area of ${LOCATION.mapQuery}`}
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <ul className="conn">
            {LOCATION.connectivity.map(c => (
              <li key={c.label}>
                <b>{c.label}</b>
                <span>
                  {c.detail}
                  {c.status === 'placeholder' && <em className="tag">To verify</em>}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="note small">Distances and travel times will be published only after verification.</p>
      </div>
    </section>
  )
}
