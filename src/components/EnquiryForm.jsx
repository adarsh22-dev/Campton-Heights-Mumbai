import { useState } from 'react'
import { PROJECT } from '../data/project'

const KINDS = ['2 BHK', '3 BHK', '4 BHK', 'Penthouse']

export default function EnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    config: '3 BHK',
    message: '',
    mode: 'callback',
    consent: false,
  })
  const [errs, setErrs] = useState({})
  const [sent, setSent] = useState(false)
  const wa = String(PROJECT.whatsapp).replace(/\D/g, '')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.'
    if (!form.consent) e.consent = 'Please accept the privacy consent to continue.'
    return e
  }

  const text = () => {
    const parts = [
      'Hello, I am interested in ' + PROJECT.name + ', ' + PROJECT.location + '.',
      'Name: ' + form.name,
      'Phone: ' + form.phone,
      form.email ? 'Email: ' + form.email : '',
      'Configuration: ' + form.config,
      'Request: ' + (form.mode === 'callback' ? 'Request a callback' : 'Site visit / price list'),
      form.message ? 'Message: ' + form.message : '',
    ]
    return parts.filter(Boolean).join('\n')
  }

  const submit = async e => {
    e.preventDefault()
    const v = validate()
    setErrs(v)
    if (Object.keys(v).length) return
    setSent(true)
    if (wa) {
      const href = `https://wa.me/${wa}?text=${encodeURIComponent(text())}`
      window.open(href, '_blank', 'noopener')
    } else if (PROJECT.email) {
      window.location.href = `mailto:${PROJECT.email}?subject=${encodeURIComponent('Enquiry - ' + PROJECT.name)}&body=${encodeURIComponent(text())}`
    }
  }

  return (
    <section id="contact" className="band alt">
      <div className="in">
        <div className="contact-grid">
          <div className="contact-intro">
            <p className="eyebrow">Get in touch</p>
            <h2>Enquire about Campton Heights</h2>
            <p className="lead">Share your details and the sales team will call you back with the price list, floor plan and availability.</p>
            <div className="contact-actions">
              {wa && (
                <a className="btn gold" href={`https://wa.me/${wa}`} target="_blank" rel="noopener">
                  WhatsApp us
                </a>
              )}
              {PROJECT.phone && (
                <a className="btn ghost" href={`tel:${PROJECT.phone}`}>
                  Call {PROJECT.phone}
                </a>
              )}
            </div>
          </div>
          <form className="form" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="f-name">Full name *</label>
            <input id="f-name" autoComplete="name" value={form.name} onChange={e => set('name', e.target.value)} aria-invalid={!!errs.name} aria-describedby={errs.name ? 'e-name' : undefined} />
            {errs.name && <span id="e-name" className="err">{errs.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone number *</label>
            <input id="f-phone" type="tel" autoComplete="tel" placeholder="+91" value={form.phone} onChange={e => set('phone', e.target.value)} aria-invalid={!!errs.phone} aria-describedby={errs.phone ? 'e-phone' : undefined} />
            {errs.phone && <span id="e-phone" className="err">{errs.phone}</span>}
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" type="email" autoComplete="email" value={form.email} onChange={e => set('email', e.target.value)} aria-invalid={!!errs.email} aria-describedby={errs.email ? 'e-email' : undefined} />
            {errs.email && <span id="e-email" className="err">{errs.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="f-config">Configuration</label>
            <select id="f-config" value={form.config} onChange={e => set('config', e.target.value)}>
              {KINDS.map(k => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-mode">I would like to</label>
            <select id="f-mode" value={form.mode} onChange={e => set('mode', e.target.value)}>
              <option value="callback">Request a callback</option>
              <option value="sitevisit">Schedule a site visit</option>
            </select>
          </div>
          <div className="field wide">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" rows="3" value={form.message} onChange={e => set('message', e.target.value)} />
          </div>
          <div className="field wide check">
            <input id="f-consent" type="checkbox" checked={form.consent} onChange={e => set('consent', e.target.checked)} aria-invalid={!!errs.consent} />
            <label htmlFor="f-consent">
              I consent to being contacted by the sales team and accept the privacy policy. *
            </label>
            {errs.consent && <span className="err">{errs.consent}</span>}
          </div>
          <div className="field wide row-btns">
            <button type="submit" className="btn gold">Submit enquiry</button>
          </div>
          {sent && (
            <p className="sent wide" role="status">
              Thank you, {form.name}. Your enquiry has been prepared{wa ? ' in WhatsApp' : ''} — our team will contact you shortly.
            </p>
          )}
          </form>
        </div>
      </div>
    </section>
  )
}
