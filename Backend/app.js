import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import env from './config/env.js'
import logger from './utils/logger.js'
import { apiLimiter } from './middlewares/rateLimit.middleware.js'
import { errorMiddleware, notFoundMiddleware } from './middlewares/error.middleware.js'
import authRoutes from './routes/auth.routes.js'
import postRoutes from './routes/post.routes.js'
import commentRoutes from './routes/comment.routes.js'
import userRoutes from './routes/user.routes.js'


const app = express()

// ─── Security middleware ──────────────────────────────────────────────────────

app.use(helmet({
  crossOriginEmbedderPolicy: false, // Allow media from other origins
}))

app.use(cors({
  origin: env.CLIENT_ORIGIN,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}))

// Trust proxy (needed for rate limiting behind nginx/load balancer)
app.set('trust proxy', 1)

// ─── Request parsing ──────────────────────────────────────────────────────────

app.use(express.json({ limit: '50kb' })) // Reject oversized payloads
app.use(express.urlencoded({ extended: false }))

// ─── Logging ─────────────────────────────────────────────────────────────────

// Morgan streams into Winston so all logs flow through one system
const morganStream = { write: (msg) => logger.http(msg.trim()) }
app.use(morgan(env.isDev ? 'dev' : 'combined', { stream: morganStream }))

// ─── Global rate limit ────────────────────────────────────────────────────────

app.use('/api', apiLimiter)

// ─── Health check ─────────────────────────────────────────────────────────────

app.get('/health', (req, res) => {
  res.json({ status: 'ok', env: env.NODE_ENV, timestamp: new Date().toISOString() })
})

// root route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Stanzra API is running'
  })
})
// ─── API Routes ───────────────────────────────────────────────────────────────

app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/users', userRoutes)

// ─── Error handling (must be last) ───────────────────────────────────────────

app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app