import { Router } from 'express'
import * as commentController from '../controllers/comment.controller.js'
import { authenticate } from '../middlewares/auth.middleware.js'

const router = Router()

// Delete comment by comment ID (not scoped to post)
router.delete('/:id', authenticate, commentController.deleteComment)

export default router