import { useEffect, useState } from 'react'
import { PROJECT } from '../data/project'

const LINKS = [
  ['Overview', '#overview'],
  ['Amenities', '#amenities'],
  ['Floor plans', '#plans'],
  ['Gallery', '#gallery'],
  ['Location', '#location'],
  ['Pricing', '#pricing'],
  ['Updates', '#updates'],
  ['FAQ', '#faq'],
]

export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header id="site-nav" className={'on' + (scrolled ? ' scrolled' : '') + (open ? ' menu-open' : '')}>
      <a href="#hero" className="brand" onClick={() => setOpen(false)}>
        {PROJECT.name}
      </a>
      <div
        className={'nav-scrim' + (open ? ' open' : '')}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <nav aria-label="Sections" id="site-nav-links" className={open ? 'open' : ''}>
        <p className="nav-title">Menu</p>
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#enquire" className="btn gold" onClick={() => setOpen(false)}>
          Enquire now
        </a>
      </nav>
      <button
        className="burger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-nav-links"
        onClick={() => setOpen(v => !v)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}

