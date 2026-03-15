import rateLimit from 'express-rate-limit'
import { HTTP } from '../constants/index.js'
import env from '../config/env.js'

const rateLimitResponse = (req, res) => {
  res.status(HTTP.TOO_MANY).json({
    success: false,
    message: 'Too many requests — please slow down.',
  })
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.isProd ? 10 : 1000,
  standardHeaders: true,
  legacyHeaders: false,
  handler: rateLimitResponse,
})

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: env.isProd ? 200 : 1000,
  standardHeaders: true,
  legacyHeaders: false,
  handler: rateLimitResponse,
})

const writeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: env.isProd ? 30 : 200,
  standardHeaders: true,
  legacyHeaders: false,
  handler: rateLimitResponse,
})

export { authLimiter, apiLimiter, writeLimiter }