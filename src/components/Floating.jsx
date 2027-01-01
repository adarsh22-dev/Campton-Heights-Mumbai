import { useEffect, useState } from 'react'
import { PROJECT } from '../data/project'
import { calm } from '../utils'

export default function Floating() {
  const [top, setTop] = useState(false)
  const wa = String(PROJECT.whatsapp).replace(/\D/g, '')

  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' })

  return (
    <>
      {wa && (
        <a
          id="wa-float"
          href={`https://wa.me/${wa}`}
          target="_blank"
          rel="noopener"
          aria-label="Enquire on WhatsApp"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.1-.5l-.7-1.6c-.1-.3-.3-.2-.5-.2h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.8 2.8 4.3 3.8 1.6.6 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z" />
          </svg>
        </a>
      )}

      <button id="to-top" className={top ? 'on' : ''} onClick={toTop} aria-label="Back to top" tabIndex={top ? 0 : -1}>
        ↑
      </button>

      <div id="mobile-bar" aria-label="Quick contact">
        {PROJECT.phone && (
          <a href={`tel:${PROJECT.phone}`}>Call</a>
        )}
        {wa && (
          <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener">
            WhatsApp
          </a>
        )}
        <a href="#contact">Enquire</a>
      </div>
    </>
  )
}
