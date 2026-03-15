import { Router } from 'express'
import * as authController from '../controllers/auth.controller.js'
import { authenticate } from '../middlewares/auth.middleware.js'
import { validate } from '../middlewares/validate.middleware.js'
import { authLimiter } from '../middlewares/rateLimit.middleware.js'

const router = Router()

// Apply strict rate limiting to all auth routes
router.use(authLimiter)

router.post('/register', validate('register'), authController.register)
router.post('/login', validate('login'), authController.login)
router.get('/me', authenticate, authController.getMe)

export default router