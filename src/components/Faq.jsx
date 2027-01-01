import { useState } from 'react'
import { FAQS } from '../data/project'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="band">
      <div className="in">
        <p className="eyebrow">Frequently asked questions</p>
        <h2>Questions, answered</h2>
        <div className="faq-list">
          {FAQS.map((f, i) => {
            const on = open === i
            return (
              <div key={f.q} className={'faq-item' + (on ? ' on' : '')}>
                <h3>
                  <button
                    id={`faq-b${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-p${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                  >
                    {f.q}
                    <span aria-hidden="true">{on ? '−' : '+'}</span>
                  </button>
                </h3>
                <div id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} hidden={!on}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
