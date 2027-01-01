import { useState } from 'react'
import { FLOORS, PROJECT, PRICING } from '../data/project'
import { num, cash } from '../utils'
import { downloadFile, floorPlanText } from '../downloads'

const KINDS = [...new Set(FLOORS.map(f => f.type))].reverse()

const configs = KINDS.map(type => {
  const a = FLOORS.filter(f => f.type === type)
  const n = a.map(f => f.floor)
  return {
    type,
    size: a[0].homeSize,
    homes: a[0].homes,
    lo: Math.min(...n),
    hi: Math.max(...n),
    price: Math.min(...a.map(f => f.price)),
  }
})

export default function FloorPlans() {
  const [active, setActive] = useState(configs[0].type)
  const [compare, setCompare] = useState(false)
  const c = configs.find(x => x.type === active)

  const rooms = [
    ['Living / dining', 'To be confirmed'],
    ['Master bedroom', 'To be confirmed'],
    ['Other bedrooms', c.homes > 2 ? `${Math.min(c.homes - 1, 3)} nos.` : 'To be confirmed'],
    ['Bathrooms', 'To be confirmed'],
    ['Balcony / utility', 'To be confirmed'],
    ['Carpet area', `${num(c.size)} sq ft`],
  ]

  return (
    <section id="plans" className="band">
      <div className="in">
        <p className="eyebrow">Apartment floor plans</p>
        <h2>Choose your configuration</h2>
        <p className="lead">
          Actual floor plan drawings have not been supplied yet. Sizes below are sample data and measurements must be
          verified with the sales team.
        </p>

        <div className="tabs" role="tablist" aria-label="Apartment configurations">
          {configs.map(x => (
            <button
              key={x.type}
              role="tab"
              aria-selected={x.type === active}
              onClick={() => setActive(x.type)}
            >
              {x.type.replace('bedroom', 'BHK')}
            </button>
          ))}
        </div>

        <div className="plan-grid" role="tabpanel" aria-label={c.type}>
          <div className="plan-preview">
            <div className="plan-placeholder">
              <b>{c.type.replace('bedroom', 'BHK')} floor plan</b>
              <span>Floor plan drawing not supplied yet</span>
            </div>
          </div>
          <div className="plan-info">
            <h3>{c.type.replace('bedroom', 'BHK')}</h3>
            <p className="price">
              From {cash(c.price)}
              <span>Sample price</span>
            </p>
            <dl className="spec">
              {rooms.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div>
                <dt>Floors</dt>
                <dd>{c.lo === c.hi ? `Floor ${c.lo}` : `${c.lo} to ${c.hi}`}</dd>
              </div>
              <div>
                <dt>Homes per floor</dt>
                <dd>{c.homes}</dd>
              </div>
            </dl>
            <div className="row-btns">
              <button
                className="btn gold"
                onClick={() =>
                  downloadFile(
                    `${PROJECT.name}-${c.type.replace(/\s+/g, '-')}-floor-plan.txt`,
                    floorPlanText([c, ...configs.filter(x => x !== c)])
                  )
                }
              >
                Download floor plan
              </button>
              <a className="btn ghost" href="#enquire">
                Request pricing
              </a>
              <button className="btn ghost" onClick={() => setCompare(v => !v)} aria-expanded={compare}>
                {compare ? 'Hide comparison' : 'Compare configurations'}
              </button>
            </div>
          </div>
        </div>

        {compare && (
          <div className="table-wrap">
            <table className="cmp" aria-label="Configuration comparison">
              <thead>
                <tr>
                  <th>Configuration</th>
                  <th>Size</th>
                  <th>Homes / floor</th>
                  <th>Floors</th>
                  <th>Starting price</th>
                </tr>
              </thead>
              <tbody>
                {configs.map(x => (
                  <tr key={x.type} className={x.type === active ? 'hl' : ''}>
                    <td>{x.type.replace('bedroom', 'BHK')}</td>
                    <td>{num(x.size)} sq ft</td>
                    <td>{x.homes}</td>
                    <td>{x.lo === x.hi ? x.lo : `${x.lo}–${x.hi}`}</td>
                    <td>{cash(x.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note small">{PRICING.disclaimer}</p>
          </div>
        )}
      </div>
    </section>
  )
}
