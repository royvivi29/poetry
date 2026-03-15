import logger from '../utils/logger.js'
import ApiError from '../utils/ApiError.js'
import env from '../config/env.js'
import { HTTP } from '../constants/index.js'

function errorMiddleware(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error('FULL ERROR:', err) 

  let statusCode = HTTP.SERVER_ERROR
  let message = 'Internal server error'
  let details = null

  // ── ApiError (our own typed errors) ──────────────────────────────────────
  if (err instanceof ApiError) {
    statusCode = err.statusCode
    message = err.message
    details = err.details
  }

  // ── Mongoose validation error ─────────────────────────────────────────────
  else if (err.name === 'ValidationError') {
    statusCode = HTTP.UNPROCESSABLE
    message = 'Validation failed'
    details = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }))
  }

  // ── Mongoose duplicate key ────────────────────────────────────────────────
  else if (err.code === 11000) {
    statusCode = HTTP.CONFLICT
    const field = Object.keys(err.keyValue)[0]
    message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
  }

  // ── Mongoose CastError (invalid ObjectId) ────────────────────────────────
  else if (err.name === 'CastError') {
    statusCode = HTTP.BAD_REQUEST
    message = `Invalid ${err.path}: ${err.value}`
  }

  // ── JWT errors ────────────────────────────────────────────────────────────
  else if (err.name === 'JsonWebTokenError') {
    statusCode = HTTP.UNAUTHORIZED
    message = 'Invalid token'
  } else if (err.name === 'TokenExpiredError') {
    statusCode = HTTP.UNAUTHORIZED
    message = 'Token expired'
  }

  if (statusCode >= 500) {
    logger.error(`[${req.method}] ${req.path} — ${err.message}`, { stack: err.stack })
  } else {
    logger.warn(`[${req.method}] ${req.path} — ${statusCode}: ${message}`)
  }

  const response = {
    success: false,
    message,
    ...(details && { details }),
    ...(env.isDev && statusCode >= 500 && { stack: err.stack }),
  }

  res.status(statusCode).json(response)
}

function notFoundMiddleware(req, res) {
  res.status(HTTP.NOT_FOUND).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
  })
}

export { errorMiddleware, notFoundMiddleware }