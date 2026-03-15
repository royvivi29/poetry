import { Router } from 'express'
import * as userController from '../controllers/user.controller.js'
import { authenticate } from '../middlewares/auth.middleware.js'
import { validate } from '../middlewares/validate.middleware.js'

const router = Router()

router.get('/username/:username', userController.getByUsername)
router.get('/:id/posts', authenticate, userController.getUserPosts)
router.get('/:id/drafts', authenticate, userController.getUserDrafts)
router.patch('/me/profile', authenticate, validate('updateProfile'), userController.updateProfile)
router.patch('/me/password', authenticate, validate('updatePassword'), userController.updatePassword)
router.get('/:id', userController.getUser)
export default router