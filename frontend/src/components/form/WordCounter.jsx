export function WordCounter({ count, max }) {
  const remaining = max - count
  const isWarning = remaining <= 30
  const isExceeded = remaining < 0
  return (
    <div className={`flex items-center gap-2 font-mono text-xs transition-colors duration-300 ${
      isExceeded ? 'text-vermillion' : isWarning ? 'text-amber-warm' : 'text-ink-600'
    }`}>
      <div className="relative w-24 h-px bg-ink-700">
        <div
          className={`absolute inset-y-0 left-0 transition-all duration-300 ${
            isExceeded ? 'bg-vermillion' : isWarning ? 'bg-amber-warm' : 'bg-ink-500'
          }`}
          style={{ width: `${Math.min((count / max) * 100, 100)}%` }}
        />
      </div>
      <span>
        {isExceeded ? `${Math.abs(remaining)} over limit` : `${remaining} words remaining`}
      </span>
    </div>
  )
}