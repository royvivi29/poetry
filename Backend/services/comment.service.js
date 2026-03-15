import Comment from '../models/Comment.js'
import Post from '../models/Post.js'
import ApiError from '../utils/ApiError.js'
import { PAGINATION } from '../constants/index.js'

async function getCommentsByPost(postId, params) {
  const page = Math.max(1, params.page || PAGINATION.DEFAULT_PAGE)
  const limit = Math.min(params.limit || PAGINATION.DEFAULT_LIMIT, PAGINATION.MAX_LIMIT)
  const skip = (page - 1) * limit

  const [comments, total] = await Promise.all([
    Comment.find({ post: postId })
      .populate('author', 'username avatar')
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Comment.countDocuments({ post: postId }),
  ])

  return {
    data: comments,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalResults: total,
  }
}

async function createComment(postId, body, authorId) {
  const post = await Post.findById(postId).select('_id isDraft isHidden').lean()
  if (!post || post.isDraft || post.isHidden) {
    throw ApiError.notFound('Post not found')
  }

  const [comment] = await Promise.all([
    Comment.create({ post: postId, author: authorId, body }),
    Post.updateOne({ _id: postId }, { $inc: { commentsCount: 1 } }),
  ])

  return Comment.findById(comment._id).populate('author', 'username avatar').lean()
}

async function deleteComment(commentId, requestingUserId, requestingUserRole) {
  const comment = await Comment.findById(commentId).lean()
  if (!comment) throw ApiError.notFound('Comment not found')

  const isAuthor = comment.author.toString() === requestingUserId
  const isAdmin = requestingUserRole === 'admin'

  if (!isAuthor && !isAdmin) {
    throw ApiError.forbidden('You cannot delete this comment')
  }

  await Promise.all([
    Comment.deleteOne({ _id: commentId }),
    Post.updateOne({ _id: comment.post }, { $inc: { commentsCount: -1 } }),
  ])
}

export { getCommentsByPost, createComment, deleteComment }