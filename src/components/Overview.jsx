import { OVERVIEW, FLOORS, PROJECT } from '../data/project'
import Counter from './Counter'

const CONFIGS = [...new Set(FLOORS.map(f => f.type))].length

export default function Overview() {
  return (
    <section id="overview" className="band">
      <div className="in">
        <p className="eyebrow">Project overview</p>
        <h2>A landmark address rising 40 floors above {PROJECT.location}</h2>
        <p className="lead">{OVERVIEW.intro}</p>
        <div className="counters">
          <Counter to={FLOORS.length} label="Residential floors" />
          <Counter to={CONFIGS} label="Home configurations" />
          <Counter to={FLOORS.reduce((a, f) => a + f.homes, 0)} label="Residences planned" />
        </div>
        <p className="sample note">Counter figures above are sample data until verified.</p>

        <div className="cols">
          <article className="panel">
            <h3>Architectural vision</h3>
            <p>{OVERVIEW.vision}</p>
            <h3 className="mt">Key specifications</h3>
            <dl className="spec">
              {OVERVIEW.notes.map(n => (
                <div key={n.label}>
                  <dt>{n.label}</dt>
                  <dd>{n.value}</dd>
                </div>
              ))}
            </dl>
          </article>
          <article className="panel">
            <h3>Project highlights</h3>
            <ul className="ticks">
              {OVERVIEW.highlights.map(h => (
                <li key={h.label}>
                  <span>{h.label}</span>
                  <b>
                    {h.value}
                    {!h.verified && <em className="tag">To verify</em>}
                  </b>
                </li>
              ))}
            </ul>
            <h3 className="mt">Building features</h3>
            <ul className="ticks plain">
              {OVERVIEW.buildingFeatures.map(f => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </article>
        </div>
        <p className="note small">{OVERVIEW.placeholderNote}</p>
      </div>
    </section>
  )
}
