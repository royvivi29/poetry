import User from '../models/User.js'
import Post from '../models/Post.js'
import ApiError from '../utils/ApiError.js'
import bcrypt from 'bcryptjs'
import env from '../config/env.js'
import { PAGINATION } from '../constants/index.js'

async function getUserById(userId) {
  const user = await User.findById(userId)
    .select('username bio avatar createdAt')
    .lean()

  if (!user) throw ApiError.notFound('User not found')
  return user
}

async function getByUsername(username) {
  const user = await User.findOne({ username })
    .select('username bio avatar createdAt')
    .lean()
  if (!user) throw ApiError.notFound('User not found')
  return user
}

async function getUserPosts(userId, params) {
  const page = Math.max(1, params.page || PAGINATION.DEFAULT_PAGE)
  const limit = Math.min(params.limit || PAGINATION.DEFAULT_LIMIT, PAGINATION.MAX_LIMIT)
  const skip = (page - 1) * limit

  const userExists = await User.exists({ _id: userId })
  if (!userExists) throw ApiError.notFound('User not found')

  const query = { author: userId, isDraft: false, isHidden: false }

  const [posts, total] = await Promise.all([
    Post.find(query)
      .select('title category language likesCount commentsCount createdAt wordCount')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments(query),
  ])

  return {
    data: posts,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalResults: total,
  }
}

async function getUserDrafts(userId, params, requestingUserId) {
  if (userId !== requestingUserId) {
    throw ApiError.forbidden('You can only view your own drafts')
  }

  const page = Math.max(1, params.page || PAGINATION.DEFAULT_PAGE)
  const limit = Math.min(params.limit || PAGINATION.DEFAULT_LIMIT, PAGINATION.MAX_LIMIT)
  const skip = (page - 1) * limit

  const query = { author: userId, isDraft: true }

  const [posts, total] = await Promise.all([
    Post.find(query)
      .select('title category language createdAt updatedAt wordCount')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments(query),
  ])

  return {
    data: posts,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalResults: total,
  }
}

async function updateProfile(userId, data) {
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: data },
    { new: true, runValidators: true }
  )
    .select('username bio avatar createdAt')
    .lean()

  if (!user) throw ApiError.notFound('User not found')
  return user
}

async function updatePassword(userId, currentPassword, newPassword) {
  const user = await User.findById(userId).select('+password')
  if (!user) throw ApiError.notFound('User not found')

  const isMatch = await user.comparePassword(currentPassword)
  if (!isMatch) throw ApiError.unauthorized('Current password is incorrect')

  user.password = await bcrypt.hash(newPassword, Number(env.BCRYPT_SALT_ROUNDS))
  await user.save()

  return { success: true }
}

export { getUserById, getByUsername, getUserPosts, getUserDrafts, updateProfile, updatePassword }