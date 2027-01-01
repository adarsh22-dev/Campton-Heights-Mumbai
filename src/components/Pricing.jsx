import { FLOORS, PROJECT, PRICING } from '../data/project'
import { num, cash } from '../utils'
import { downloadFile, costSheetText } from '../downloads'

const KINDS = [...new Set(FLOORS.map(f => f.type))].reverse()

const rows = KINDS.map(type => {
  const a = FLOORS.filter(f => f.type === type)
  const n = a.map(f => f.floor)
  const lo = Math.min(...n)
  const hi = Math.max(...n)
  return {
    type,
    size: a[0].homeSize,
    homes: a[0].homes,
    lo,
    hi,
    floors: lo === hi ? String(lo) : `${lo}–${hi}`,
    price: Math.min(...a.map(f => f.price)),
  }
})

export default function Pricing() {
  return (
    <section id="pricing" className="band dark">
      <div className="in">
        <p className="eyebrow">Pricing &amp; payment plans</p>
        <h2>Configuration pricing</h2>
        <p className="lead">
          Starting prices by configuration. {PRICING.verified ? '' : 'Sample pricing shown until verified rate cards are supplied.'}
        </p>
        <div className="price-grid">
          {rows.map(r => (
            <article key={r.type}>
              <h3>{r.type.replace('bedroom', 'BHK')}</h3>
              <p className="small-sz">{num(r.size)} sq ft · {r.homes} home{r.homes > 1 ? 's' : ''} per floor</p>
              <b>{cash(r.price)}</b>
              <span>Starting price · sample</span>
            </article>
          ))}
        </div>

        <div className="cols mt">
          <article className="panel">
            <h3>Booking amount</h3>
            <p>{PRICING.bookingAmount ? cash(PRICING.bookingAmount) : 'To be confirmed by the developer.'}</p>
            <h3 className="mt">Additional charges</h3>
            {PRICING.additionalCharges.length ? (
              <ul className="ticks plain">
                {PRICING.additionalCharges.map(c => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Itemised additional charges to be confirmed.</p>
            )}
          </article>
          <article className="panel">
            <h3>Payment plans</h3>
            {PRICING.paymentPlans.length ? (
              <ul className="ticks plain">
                {PRICING.paymentPlans.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Payment plan milestones to be confirmed by the sales team.</p>
            )}
            <div className="row-btns mt">
              <button
                className="btn gold"
                onClick={() => downloadFile(`${PROJECT.name}-cost-sheet.txt`, costSheetText(rows, PRICING))}
              >
                Download cost sheet
              </button>
              <a className="btn ghost" href="#enquire">
                Request a callback
              </a>
            </div>
          </article>
        </div>
        <p className="note small">{PRICING.disclaimer}</p>
      </div>
    </section>
  )
}
