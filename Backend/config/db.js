import mongoose from 'mongoose'
import env from './env.js'
import logger from '../utils/logger.js'

const MONGO_OPTIONS = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  tls: true,
  tlsInsecure: true,
}

async function connectDB() {
  try {
    const conn = await mongoose.connect(env.MONGO_URI, MONGO_OPTIONS)
    logger.info(`MongoDB connected: ${conn.connection.host}`)
  } catch (err) {
    logger.error(`MongoDB connection failed: ${err.message}`)
    logger.info('Retrying in 5 seconds...')
    setTimeout(connectDB, 5000) 
  }
}

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected — reconnecting in 5 seconds')
  setTimeout(connectDB, 5000)
})

mongoose.connection.on('error', (err) => {
  logger.error(`MongoDB error: ${err.message}`)
})

mongoose.connection.on('reconnected', () => {
  logger.info('MongoDB reconnected')
})

export default connectDB