export const num = n => Number(n).toLocaleString('en-US')

export const cash = n =>
  n >= 1e7 ? '₹' + (n / 1e7).toFixed(2) + '\u00a0Cr' : '₹' + (n / 1e5).toFixed(2) + '\u00a0Lakh'

export const left = f =>
  f.available ? `${f.available} of ${f.homes} available` : 'Sold out'

export const asset = path => new URL(path, document.baseURI).href

export const calm = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
