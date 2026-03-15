import Joi from 'joi'
import ApiError from '../utils/ApiError.js'
import { CATEGORIES, LANGUAGES, MIN_PASSWORD_LENGTH, MAX_TITLE_LENGTH } from '../constants/index.js'

const fields = {
  username: Joi.string().trim().min(2).max(32).pattern(/^[a-zA-Z0-9_]+$/),
  email: Joi.string().trim().email().lowercase(),
  password: Joi.string().min(MIN_PASSWORD_LENGTH).max(128),
  title: Joi.string().trim().min(1).max(MAX_TITLE_LENGTH),
  category: Joi.string().valid(...CATEGORIES),
  language: Joi.string().valid(...LANGUAGES),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  search: Joi.string().trim().min(1).max(100).optional().allow(''),
  bio: Joi.string().trim().max(300).allow(''),
}

const schemas = {
  register: Joi.object({
    username: fields.username.required(),
    email: fields.email.required(),
    password: fields.password.required(),
  }),

  login: Joi.object({
    email: fields.email.required(),
    password: Joi.string().required(),
  }),

  createPost: Joi.object({
    title: fields.title.required(),
    content: Joi.string().trim().min(1).required(),
    contentHtml: Joi.string().allow(null, ''),
    category: fields.category.required(),
    language: fields.language.default('en'),
    isDraft: Joi.boolean().default(false),
  }),

  updatePost: Joi.object({
    title: fields.title,
    content: Joi.string().trim().min(1),
    contentHtml: Joi.string().allow(null, ''),
    category: fields.category,
    language: fields.language,
    isDraft: Joi.boolean(),
  }).min(1),

  listPosts: Joi.object({
    page: fields.page,
    limit: fields.limit,
    category: fields.category,
    language: fields.language,
    search: fields.search,
  }),

  createComment: Joi.object({
    body: Joi.string().trim().min(1).max(500).required(),
  }),

  updateProfile: Joi.object({
    bio: fields.bio,
    avatar: Joi.string().uri().allow(null, ''),
  }).min(1),

  updatePassword: Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(MIN_PASSWORD_LENGTH).max(128).required(),
  }),

  listUserPosts: Joi.object({
    page: fields.page,
    limit: fields.limit,
  }),
}

function validate(schemaName, source = 'body') {
  const schema = schemas[schemaName]
  if (!schema) throw new Error(`Unknown validation schema: "${schemaName}"`)

  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    })

    if (error) {
      const details = error.details.map((d) => ({
        field: d.path.join('.'),
        message: d.message.replace(/['"]/g, ''),
      }))
      return next(ApiError.unprocessable('Validation failed', details))
    }

    if (source === 'query') {
      Object.assign(req.query, value)
    } else {
      req[source] = value
    }
    next()
  }
}

export { validate, schemas }