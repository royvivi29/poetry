import asyncHandler from '../utils/asyncHandler.js'
import * as postService from '../services/post.service.js'
import { HTTP } from '../constants/index.js'

const listPosts = asyncHandler(async (req, res) => {
  const result = await postService.listPosts(req.query, req.user?.id)
  res.status(HTTP.OK).json({ success: true, ...result })
})

const getPost = asyncHandler(async (req, res) => {
  const post = await postService.getPostById(req.params.id, req.user?.id)
  res.status(HTTP.OK).json({ success: true, data: post })
})

const createPost = asyncHandler(async (req, res) => {
  const post = await postService.createPost(req.body, req.user.id)
  res.status(HTTP.CREATED).json({ success: true, data: post })
})

const updatePost = asyncHandler(async (req, res) => {
  const post = await postService.updatePost(req.params.id, req.body, req.user.id)
  res.status(HTTP.OK).json({ success: true, data: post })
})

const deletePost = asyncHandler(async (req, res) => {
  await postService.deletePost(req.params.id, req.user.id, req.user.role)
  res.status(HTTP.NO_CONTENT).send()
})

const toggleLike = asyncHandler(async (req, res) => {
  const result = await postService.toggleLike(req.params.id, req.user.id)
  res.status(HTTP.OK).json({ success: true, ...result })
})

const reportPost = asyncHandler(async (req, res) => {
  const result = await postService.reportPost(req.params.id, req.user.id)
  res.status(HTTP.OK).json({ success: true, ...result })
})

export { listPosts, getPost, createPost, updatePost, deletePost, toggleLike, reportPost }