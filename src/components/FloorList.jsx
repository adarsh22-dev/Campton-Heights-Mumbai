import { useRef, useState } from 'react'
import { FLOORS } from '../data/project'
import { num, cash, left } from '../utils'
import { kinds } from './Homes'

const FILTERS = ['Available', 'All floors', ...kinds]

export default function FloorList({ onShow }) {
  const [fil, setFil] = useState('Available')
  const filRef = useRef(null)

  const rows = FLOORS.filter(f =>
    fil === 'All floors' || (fil === 'Available' ? f.available : f.type === fil)
  )

  const pickFilter = k => {
    setFil(k)
    const buttons = [...filRef.current.children]
    buttons.find(x => x.textContent === k)?.focus()
  }

  return (
    <section id="floors" className="band">
      <div className="in">
        <h2>Every floor and what is left</h2>
        <p className="sample note">Sample prices and availability</p>
        <div id="fil" ref={filRef} role="group" aria-label="Filter floors">
          {FILTERS.map(k => (
            <button key={k} aria-pressed={k === fil} onClick={() => pickFilter(k)}>
              {k}
            </button>
          ))}
        </div>
        <div id="list">
          {rows.map(f => (
            <button key={f.floor} data-f={f.floor} className={f.available ? '' : 'no'} onClick={() => onShow(f.floor)}>
              <b>{f.floor}</b>
              <span>{f.type}</span>
              <span>{cash(f.price)}</span>
              <i>
                {num(f.homeSize)} sq ft, {left(f).toLowerCase()}
              </i>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
