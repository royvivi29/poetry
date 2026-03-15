import asyncHandler from '../utils/asyncHandler.js'
import * as authService from '../services/auth.service.js'
import { HTTP } from '../constants/index.js'


const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body)
  res.status(HTTP.CREATED).json({ success: true, ...result })
})

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body)
  res.status(HTTP.OK).json({ success: true, ...result })
})

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getMe(req.user.id)
  res.status(HTTP.OK).json({ success: true, user })
})

export { register, login, getMe }