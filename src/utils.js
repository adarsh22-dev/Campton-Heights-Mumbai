import { PROJECT } from './data/project'

export const num = n => Number(n).toLocaleString('en-US')

export const cash = (n, currency = PROJECT.currency) =>
  currency + '\u00a0' + num(n)

export const left = f =>
  f.available ? `${f.available} of ${f.homes} available` : 'Sold out'

export const asset = path => new URL(path, document.baseURI).href

export const calm = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
