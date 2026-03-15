import asyncHandler from '../utils/asyncHandler.js'
import * as userService from '../services/user.service.js'
import { HTTP } from '../constants/index.js'

const getUser = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id)
  res.status(HTTP.OK).json({ success: true, data: user })
})

const getByUsername = asyncHandler(async (req, res) => {
  const user = await userService.getByUsername(req.params.username)
  res.status(HTTP.OK).json({ success: true, data: user })
})

const getUserPosts = asyncHandler(async (req, res) => {
  const result = await userService.getUserPosts(req.params.id, req.query)
  res.status(HTTP.OK).json({ success: true, ...result })
})

const getUserDrafts = asyncHandler(async (req, res) => {
  const result = await userService.getUserDrafts(
    req.params.id,
    req.query,
    req.user.id
  )
  res.status(HTTP.OK).json({ success: true, ...result })
})

const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user.id, req.body)
  res.status(HTTP.OK).json({ success: true, data: user })
})

const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body
  await userService.updatePassword(req.user.id, currentPassword, newPassword)
  res.status(HTTP.OK).json({ success: true, message: 'Password updated successfully' })
})

export { getUser, getByUsername, getUserPosts, getUserDrafts, updateProfile, updatePassword }