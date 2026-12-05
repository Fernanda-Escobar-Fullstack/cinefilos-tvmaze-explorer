/** Converts trusted API summaries to plain text; React still escapes the result. */
export function stripHtml(input: string | null | undefined): string {
  if (!input) return ''
  return input
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return 'No date'
  const date = new Date(`${value}T12:00:00`)
  return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat('en-US', {day: 'numeric', month: 'long', year: 'numeric'}).format(date)
}
