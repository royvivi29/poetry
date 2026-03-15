import jwt from 'jsonwebtoken'
import env from '../config/env.js'

function generateToken(userId, role) {
  return jwt.sign({ sub: userId, role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
    issuer: 'Stanzra',
  })
}

function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET, { issuer: 'Stanzra' })
}

export { generateToken, verifyToken }