import { createLogger, format, transports } from 'winston'
import env from '../config/env.js'

const { combine, timestamp, colorize, printf, json, errors } = format

const devFormat = combine(
  colorize(),
  timestamp({ format: 'HH:mm:ss' }),
  errors({ stack: true }),
  printf(({ level, message, timestamp, stack }) =>
    stack
      ? `${timestamp} [${level}]: ${message}\n${stack}`
      : `${timestamp} [${level}]: ${message}`
  )
)

const prodFormat = combine(
  timestamp(),
  errors({ stack: true }),
  json()
)

const logger = createLogger({
  level: env.isDev ? 'debug' : 'info',
  format: env.isProd ? prodFormat : devFormat,
  transports: [
    new transports.Console(),
    ...(env.isProd
      ? [
          new transports.File({ filename: 'logs/error.log', level: 'error' }),
          new transports.File({ filename: 'logs/combined.log' }),
        ]
      : []),
  ],
  exitOnError: false,
})

export default logger