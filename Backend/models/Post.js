import mongoose from 'mongoose'
import { CATEGORIES, LANGUAGES, MAX_WORDS } from '../constants/index.js'

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },
    contentHtml: {
      type: String,
      default: null,
    },
    wordCount: {
      type: Number,
      required: true,
      max: [MAX_WORDS, `Content cannot exceed ${MAX_WORDS} words`],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: CATEGORIES,
      lowercase: true,
    },
    language: {
      type: String,
      required: true,
      enum: LANGUAGES,
      default: 'en',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isDraft: {
      type: Boolean,
      default: false,
    },
    likesCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    commentsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    reportsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    isHidden: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v
        delete ret.reportsCount
        return ret
      },
    },
  }
)

postSchema.index(
  { title: 'text', content: 'text' },
  {
    weights: { title: 3, content: 1 },
    name: 'post_text_search',
    default_language: 'english',
    language_override: 'search_language',
  }
)

postSchema.index({ category: 1, language: 1 }, { name: 'category_language' })
postSchema.index({ author: 1, isDraft: 1 }, { name: 'author_draft' })
postSchema.index({ createdAt: -1 }, { name: 'feed_sort' })
postSchema.index({ isDraft: 1 }, { name: 'draft_filter' })
postSchema.index({ language: 1 }, { name: 'language_filter' })

export default mongoose.model('Post', postSchema)