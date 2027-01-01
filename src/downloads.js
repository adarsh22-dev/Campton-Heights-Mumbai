import { PROJECT } from './data/project'

const fmt = n => Number(n).toLocaleString('en-US')

export function downloadFile(name, content, type = 'text/plain') {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function costSheetText(rows, pricing) {
  const lines = [
    `${PROJECT.name}, ${PROJECT.location}`,
    `Developer: ${PROJECT.builder}`,
    `Expected possession: ${PROJECT.possession}`,
    '',
    'Configuration | Size (sq ft) | Floors | Starting price',
  ]
  rows.forEach(r => {
    lines.push(
      `${r.type} | ${fmt(r.size)} | ${r.floors} | ${PROJECT.currency} ${fmt(r.price)}`
    )
  })
  lines.push('')
  lines.push('Note: figures are indicative sample data until verified pricing is supplied.')
  if (!pricing.verified) lines.push('Booking amount, payment plans and additional charges: to be confirmed.')
  return lines.join('\n')
}

export function floorPlanText(rows) {
  const lines = [
    `${PROJECT.name}, ${PROJECT.location} - floor plan summary`,
    '',
    'Configuration | Carpet area (sq ft) | Floors',
  ]
  rows.forEach(r => lines.push(`${r.type} | ${fmt(r.size)} | ${r.floors}`))
  lines.push('', 'Actual floor plan drawings have not been supplied yet. Confirm measurements with the sales team.')
  return lines.join('\n')
}
