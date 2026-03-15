import { verifyToken } from '../utils/generateToken.js'
import ApiError from '../utils/ApiError.js'
import asyncHandler from '../utils/asyncHandler.js'
import { ROLES } from '../constants/index.js'

const authenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization

  if (!header || !header.startsWith('Bearer ')) {
    throw ApiError.unauthorized('No token provided')
  }

  const token = header.slice(7)

  let payload
  try {
    payload = verifyToken(token)
  } catch (err) {
    const msg = err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token'
    throw ApiError.unauthorized(msg)
  }

  req.user = { id: payload.sub, role: payload.role }
  next()
})

const optionalAuthenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) return next()

  try {
    const payload = verifyToken(header.slice(7))
    req.user = { id: payload.sub, role: payload.role }
  } catch {
    // ignore
  }
  next()
})

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== ROLES.ADMIN) {
    return next(ApiError.forbidden('Admin access required'))
  }
  next()
}

export { authenticate, optionalAuthenticate, requireAdmin }