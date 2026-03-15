import { HTTP } from '../constants/index.js'

class ApiError extends Error {
  constructor(statusCode, message, details = null) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.details = details
    Error.captureStackTrace(this, this.constructor)
  }

  static badRequest(msg, details) {
    return new ApiError(HTTP.BAD_REQUEST, msg, details)
  }

  static unauthorized(msg = 'Unauthorized') {
    return new ApiError(HTTP.UNAUTHORIZED, msg)
  }

  static forbidden(msg = 'Forbidden') {
    return new ApiError(HTTP.FORBIDDEN, msg)
  }

  static notFound(msg = 'Not found') {
    return new ApiError(HTTP.NOT_FOUND, msg)
  }

  static conflict(msg) {
    return new ApiError(HTTP.CONFLICT, msg)
  }

  static unprocessable(msg, details) {
    return new ApiError(HTTP.UNPROCESSABLE, msg, details)
  }
}

export default ApiError