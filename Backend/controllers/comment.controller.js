import asyncHandler from '../utils/asyncHandler.js'
import * as commentService from '../services/comment.service.js'
import { HTTP } from '../constants/index.js'

const getComments = asyncHandler(async (req, res) => {
  const result = await commentService.getCommentsByPost(req.params.id, req.query)
  res.status(HTTP.OK).json({ success: true, ...result })
})

const createComment = asyncHandler(async (req, res) => {
  const comment = await commentService.createComment(
    req.params.id,
    req.body.body,
    req.user.id
  )
  res.status(HTTP.CREATED).json({ success: true, data: comment })
})

const deleteComment = asyncHandler(async (req, res) => {
  await commentService.deleteComment(req.params.id, req.user.id, req.user.role)
  res.status(HTTP.NO_CONTENT).send()
})

export { getComments, createComment, deleteComment }