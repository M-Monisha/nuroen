export function splitIntoPoints(text: string): string[] {
  const cleaned = text.trim()
  if (!cleaned) return []

  // Prefer explicit semicolon clauses when present and substantive
  if (cleaned.includes('; ') && cleaned.length > 90) {
    const semi = cleaned
      .split(/;\s+/)
      .map(s => s.replace(/\.$/, '').trim())
      .filter(Boolean)
    if (semi.length >= 2) return semi
  }

  // Split cleanly into sentences without altering wording
  const sentences = cleaned
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/)
    .map(s => s.trim())
    .filter(Boolean)

  if (sentences.length >= 2) return sentences
  return [cleaned]
}

export default function BulletText({
  text,
  className = '',
  forcePoints,
}: {
  text?: string
  className?: string
  forcePoints?: string[]
}) {
  const points = forcePoints ?? (text ? splitIntoPoints(text) : [])
  if (!points.length) return null

  if (points.length === 1) {
    return <p className={className || undefined}>{points[0]}</p>
  }

  return (
    <ul className={`pt-list${className ? ` ${className}` : ''}`}>
      {points.map((pt, i) => (
        <li key={i}>{pt}</li>
      ))}
    </ul>
  )
}
