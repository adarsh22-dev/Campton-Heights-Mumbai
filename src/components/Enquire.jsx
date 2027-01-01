import { useEffect, useRef, useState } from 'react'
import { PROJECT, FLOORS } from '../data/project'
import { num, cash } from '../utils'
import { downloadFile } from '../downloads'

const by = Object.fromEntries(FLOORS.map(f => [f.floor, f]))

export default function Enquire({ cur }) {
  const [copied, setCopied] = useState('')
  const msgRef = useRef(null)
  const f = by[cur]
  const m = `Hello, I am interested in floor ${cur} of ${PROJECT.name}, ${PROJECT.location} (${f.type}, ${num(f.homeSize)} sq ft). Please share the floor plan and payment plan.`
  const wa = String(PROJECT.whatsapp).replace(/\D/g, '')

  useEffect(() => setCopied(''), [cur])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(m)
      setCopied('Copied')
    } catch {
      getSelection().selectAllChildren(msgRef.current)
      setCopied('Selected, press copy')
    }
  }

  return (
    <section id="enquire" className="band">
      <div className="in">
        <div>
          <h2>Ask about a floor</h2>
          <p>
            Your message follows the floor you picked on the tower. Send it to the sales team as it is, or add
            your own questions.
          </p>
        </div>
        <div>
          <div id="msg" ref={msgRef}>
            {m}
          </div>
          <div id="acts">
            {wa && (
              <a
                className="btn gold"
                target="_blank"
                rel="noopener"
                href={`https://wa.me/${wa}?text=${encodeURIComponent(m)}`}
              >
                Send on WhatsApp
              </a>
            )}
            <button className={'btn' + (wa ? '' : ' gold')} id="cp" onClick={copy}>
              {copied || 'Copy message'}
            </button>
            {PROJECT.phone && (
              <a className="btn" href={`tel:${PROJECT.phone}`}>
                {PROJECT.phone}
              </a>
            )}
            {PROJECT.email && (
              <a className="btn" href={`mailto:${PROJECT.email}`}>
                {PROJECT.email}
              </a>
            )}
            <button
              className="btn"
              onClick={() =>
                downloadFile(
                  `${PROJECT.name}-brochure.txt`,
                  [
                    `${PROJECT.name}, ${PROJECT.location}`,
                    `Developer: ${PROJECT.builder}`,
                    `Expected possession: ${PROJECT.possession}`,
                    `Current selection: Floor ${cur} - ${f.type}, ${num(f.homeSize)} sq ft, from ${cash(f.price)}`,
                    '',
                    'Brochure content is sample data until verified project information is supplied.',
                  ].join('\n')
                )
              }
            >
              Download brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
