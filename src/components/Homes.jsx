import { FLOORS } from '../data/project'
import { num, cash } from '../utils'

const kinds = [...new Set(FLOORS.map(f => f.type))].reverse()

export { kinds }

export default function Homes({ onShow }) {
  return (
    <section id="homes" className="band">
      <div className="in">
        <h2>Four kinds of home, larger as you rise</h2>
        <p className="sample note">Sample sizes and prices</p>
        <div id="types">
          {kinds.map(k => {
            const a = FLOORS.filter(f => f.type === k)
            const n = a.map(f => f.floor)
            const lo = Math.min(...n)
            const hi = Math.max(...n)
            return (
              <article key={k}>
                <h3>{k}</h3>
                <b>{num(a[0].homeSize)}</b>
                <p>
                  sq ft, {lo === hi ? 'floor ' + lo : `floors ${lo} to ${hi}`}
                  <br />
                  From {cash(Math.min(...a.map(f => f.price)))}
                </p>
                <button data-f={lo} onClick={() => onShow(lo)}>
                  See floor {lo}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
