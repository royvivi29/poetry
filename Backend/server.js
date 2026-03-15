import app from './app.js'
import connectDB from './config/db.js'
import env from './config/env.js'
import logger from './utils/logger.js'
import mongoose from 'mongoose'

let server

async function start() {
  await connectDB()

  server = app.listen(env.PORT, () => {
    logger.info(`Stanzra API running on port ${env.PORT} [${env.NODE_ENV}]`)
  })
}

function shutdown(signal) {
  logger.info(`${signal} received — shutting down gracefully`)
  server.close(() => {
    logger.info('HTTP server closed')
    mongoose.connection.close(false, () => {
      logger.info('MongoDB connection closed')
      process.exit(0)
    })
  })
  setTimeout(() => {
    logger.error('Forced shutdown after timeout')
    process.exit(1)
  }, 10_000)
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled rejection:', reason)
})
process.on('uncaughtException', (err) => {
  logger.error('Uncaught exception:', err)
})

start()