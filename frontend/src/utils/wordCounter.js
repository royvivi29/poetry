import { MAX_WORDS } from './constants'

export function countWords(text) {
  if (!text || !text.trim()) return 0
  return text.trim().split(/\s+/).filter(Boolean).length
}

export function isWithinLimit(text, limit = MAX_WORDS) {
  return countWords(text) <= limit
}

export function getRemainingWords(text, limit = MAX_WORDS) {
  return limit - countWords(text)
}

export function getWordCountStatus(count, limit = MAX_WORDS) {
  const ratio = count / limit
  if (ratio >= 1) return 'exceeded'
  if (ratio >= 0.9) return 'warning'
  if (ratio >= 0.5) return 'progress'
  return 'idle'
}