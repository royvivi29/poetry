import { Router } from 'express'
import * as postController from '../controllers/post.controller.js'
import * as commentController from '../controllers/comment.controller.js'
import { authenticate, optionalAuthenticate } from '../middlewares/auth.middleware.js'
import { validate } from '../middlewares/validate.middleware.js'
import { writeLimiter } from '../middlewares/rateLimit.middleware.js'
const router = Router()

// Public read — optionalAuthenticate attaches user context if token present
// (used to add isLiked per post without requiring auth)
router.get('/', optionalAuthenticate, validate('listPosts', 'query'), postController.listPosts)
router.get('/:id', optionalAuthenticate, postController.getPost)

// Comments on a post — public read
router.get('/:id/comments', validate('listUserPosts', 'query'), commentController.getComments)

// Protected write routes
router.post('/', authenticate, writeLimiter, validate('createPost'), postController.createPost)
router.patch('/:id', authenticate, validate('updatePost'), postController.updatePost)
router.delete('/:id', authenticate, postController.deletePost)
router.post('/:id/like', authenticate, writeLimiter, postController.toggleLike)
router.post('/:id/report', authenticate, postController.reportPost)

// Comments — create / delete
router.post('/:id/comments', authenticate, writeLimiter, validate('createComment'), commentController.createComment)

export default router