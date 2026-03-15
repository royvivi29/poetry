import Post from '../models/Post.js'
import Like from '../models/Like.js'
import Comment from '../models/Comment.js'
import ApiError from '../utils/ApiError.js'
import { countWords } from '../utils/wordCounter.js'
import { PAGINATION, MAX_WORDS, REPORT_THRESHOLD } from '../constants/index.js'

const LIST_PROJECTION = 'title category language author isDraft likesCount commentsCount createdAt'

function buildQuery(params, includeHidden = false) {
  const query = {}

  if (!includeHidden) {
    query.isHidden = false
    query.isDraft = false
  }

  if (params.category) query.category = params.category
  if (params.language) query.language = params.language

  if (params.search) {
    query.$text = { $search: params.search }
  }

  return query
}

function paginatedResponse(data, total, page, limit) {
  return {
    data,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalResults: total,
  }
}

async function listPosts(params, requestingUserId = null) {
  const page = Math.max(1, params.page || PAGINATION.DEFAULT_PAGE)
  const limit = Math.min(params.limit || PAGINATION.DEFAULT_LIMIT, PAGINATION.MAX_LIMIT)
  const skip = (page - 1) * limit

  const query = buildQuery(params)

  const sort = params.search
    ? { score: { $meta: 'textScore' }, createdAt: -1 }
    : { createdAt: -1 }

  const [posts, total] = await Promise.all([
    Post.find(query, params.search ? { score: { $meta: 'textScore' } } : {})
      .select(LIST_PROJECTION)
      .populate('author', 'username avatar')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments(query),
  ])

  if (requestingUserId && posts.length > 0) {
    const postIds = posts.map((p) => p._id)
    const likes = await Like.find({
      user: requestingUserId,
      post: { $in: postIds },
    })
      .select('post')
      .lean()

    const likedSet = new Set(likes.map((l) => l.post.toString()))
    posts.forEach((p) => {
      p.isLiked = likedSet.has(p._id.toString())
    })
  }

  return paginatedResponse(posts, total, page, limit)
}

async function getPostById(postId, requestingUserId = null) {
  const post = await Post.findById(postId)
    .populate('author', 'username avatar bio')
    .lean()

  if (!post) throw ApiError.notFound('Post not found')
  if (post.isHidden) throw ApiError.notFound('Post not found')

  if (post.isDraft) {
    if (!requestingUserId || post.author._id.toString() !== requestingUserId) {
      throw ApiError.notFound('Post not found')
    }
  }

  if (requestingUserId) {
    const like = await Like.findOne({ user: requestingUserId, post: postId }).lean()
    post.isLiked = !!like
  }

  return post
}

async function createPost(data, authorId) {
  const wordCount = countWords(data.content)

  if (wordCount > MAX_WORDS) {
    throw ApiError.unprocessable(
      `Content exceeds the ${MAX_WORDS}-word limit`,
      [{ field: 'content', message: `${wordCount} words — ${wordCount - MAX_WORDS} over limit` }]
    )
  }

  if (wordCount === 0) {
    throw ApiError.unprocessable('Content cannot be empty')
  }

  const post = await Post.create({
    ...data,
    wordCount,
    author: authorId,
  })

  return Post.findById(post._id).populate('author', 'username avatar').lean()
}

async function updatePost(postId, data, requestingUserId) {
  const post = await Post.findById(postId).lean()
  if (!post) throw ApiError.notFound('Post not found')

  if (post.author.toString() !== requestingUserId) {
    throw ApiError.forbidden('You can only edit your own posts')
  }

  if (data.content !== undefined) {
    const wordCount = countWords(data.content)
    if (wordCount > MAX_WORDS) {
      throw ApiError.unprocessable(`Content exceeds the ${MAX_WORDS}-word limit`)
    }
    data.wordCount = wordCount
  }

  const updated = await Post.findByIdAndUpdate(
    postId,
    { $set: data },
    { new: true, runValidators: true }
  )
    .populate('author', 'username avatar')
    .lean()

  return updated
}

async function deletePost(postId, requestingUserId, requestingUserRole) {
  const post = await Post.findById(postId).lean()
  if (!post) throw ApiError.notFound('Post not found')

  const isAuthor = post.author.toString() === requestingUserId
  const isAdmin = requestingUserRole === 'admin'

  if (!isAuthor && !isAdmin) {
    throw ApiError.forbidden('You do not have permission to delete this post')
  }

  await Promise.all([
    Post.deleteOne({ _id: postId }),
    Like.deleteMany({ post: postId }),
    Comment.deleteMany({ post: postId }),
  ])
}

async function toggleLike(postId, userId) {
  const post = await Post.findById(postId).select('_id author isHidden isDraft').lean()
  if (!post || post.isHidden || post.isDraft) throw ApiError.notFound('Post not found')

  // No self-like restriction — authors can like their own posts
  let liked
  try {
    await Like.create({ user: userId, post: postId })
    await Post.updateOne({ _id: postId }, { $inc: { likesCount: 1 } })
    liked = true
  } catch (err) {
    if (err.code === 11000) {
      await Like.deleteOne({ user: userId, post: postId })
      await Post.updateOne({ _id: postId }, { $inc: { likesCount: -1 } })
      liked = false
    } else {
      throw err
    }
  }

  const updated = await Post.findById(postId).select('likesCount').lean()
  return { liked, likesCount: updated.likesCount }
}

async function reportPost(postId, userId) {
  const post = await Post.findById(postId).select('_id reportsCount isHidden').lean()
  if (!post) throw ApiError.notFound('Post not found')
  if (post.isHidden) throw ApiError.notFound('Post not found')

  const update = {
    $inc: { reportsCount: 1 },
  }

  if (post.reportsCount + 1 >= REPORT_THRESHOLD) {
    update.$set = { isHidden: true }
  }

  await Post.updateOne({ _id: postId }, update)
  return { reported: true }
}

export {
  listPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  reportPost,
}