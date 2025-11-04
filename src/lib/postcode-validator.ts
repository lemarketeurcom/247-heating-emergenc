export function validateUKPostcode(postcode: string): boolean {
  const postcodeRegex = /^[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}$/i
  const cleanPostcode = postcode.trim().toUpperCase()
  return postcodeRegex.test(cleanPostcode)
}

export function formatPostcode(postcode: string): string {
  const clean = postcode.replace(/\s+/g, '').toUpperCase()
  if (clean.length < 5) return clean
  const outward = clean.slice(0, -3)
  const inward = clean.slice(-3)
  return `${outward} ${inward}`
}

export function extractPostcodeArea(postcode: string): string {
  const clean = postcode.replace(/\s+/g, '').toUpperCase()
  const areaMatch = clean.match(/^[A-Z]{1,2}/)
  return areaMatch ? areaMatch[0] : 'UK'
}
