export const CATEGORIES = Object.freeze(['poetry', 'story', 'prose', 'flash'])

export const LANGUAGES = Object.freeze([
  'en', 'fr', 'es', 'de', 'pt', 'ja', 'zh', 'ar', 'hi', 'ru',
  'it', 'ko', 'nl', 'sv', 'pl', 'tr', 'uk', 'vi', 'id', 'fa',
])

export const ROLES = Object.freeze({ USER: 'user', ADMIN: 'admin' })

export const MAX_WORDS = 500
export const MAX_BIO_LENGTH = 300
export const MAX_TITLE_LENGTH = 120
export const MIN_PASSWORD_LENGTH = 8

export const PAGINATION = Object.freeze({
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 50,
})

export const REPORT_THRESHOLD = 5

export const HTTP = Object.freeze({
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY: 429,
  SERVER_ERROR: 500,
})