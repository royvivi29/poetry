import { MAX_WORDS } from '../constants/index.js'

function countWords(text) {
  if (!text || typeof text !== 'string') return 0
  return text.trim().split(/\s+/).filter(Boolean).length
}

function isWithinLimit(text, limit = MAX_WORDS) {
  return countWords(text) <= limit
}

export { countWords, isWithinLimit }