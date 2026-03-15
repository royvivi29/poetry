import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'
import ApiError from '../utils/ApiError.js'

function formatUser(user) {
  return {
     _id: user._id,
    id: user._id,
    username: user.username,
    email: user.email,
    bio: user.bio,
    avatar: user.avatar,
    role: user.role,
    createdAt: user.createdAt,
  }
}

async function register({ username, email, password }) {
  console.log('register payload received:', { username, email, password })

  const existing = await User.findOne({
    $or: [{ email }, { username }],
  }).lean()

  if (existing) {
    const field = existing.email === email ? 'Email' : 'Username'
    throw ApiError.conflict(`${field} is already taken`)
  }

  const user = await User.create({ username, email, password })
  const token = generateToken(user._id, user.role)

  return { token, user: formatUser(user) }
}

async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+password')

  if (!user) {
    throw ApiError.unauthorized('Invalid email or password')
  }

  const isMatch = await user.comparePassword(password)
  if (!isMatch) throw ApiError.unauthorized('Invalid email or password')

  const token = generateToken(user._id, user.role)
  return { token, user: formatUser(user) }
}

async function getMe(userId) {
  const user = await User.findById(userId).lean()
  if (!user) throw ApiError.notFound('User not found')
  return formatUser(user)
}

export { register, login, getMe }