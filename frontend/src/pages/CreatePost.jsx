import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { postsService } from '../services/api'
import { InputField, SelectDropdown, WordCounter, Button } from '../components/form/index.jsx'
import RichEditor from '../components/editor/RichEditor'
import { countWords } from '../utils/wordCounter.js'
import { CATEGORIES, LANGUAGES, MAX_WORDS } from '../utils/constants.js'

const RULES = {
  title: { required: true, requiredMessage: 'A title is required.' },
  body: {
    required: true,
    requiredMessage: 'The work cannot be empty.',
    maxWords: MAX_WORDS,
  },
  category: { required: true },
  language: { required: true },
}

export default function CreatePost() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState(null)
  const [saveMode, setSaveMode] = useState('publish')
  const [bodyHtml, setBodyHtml] = useState('')

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm(
      { title: '', body: '', category: 'poetry', language: 'en' },
      RULES
    )

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="font-serif italic text-ink-500 text-lg mb-6">
          You need to be signed in to write.
        </p>
        <Link to="/login" className="text-2xs tracking-widest2 uppercase text-vermillion font-mono hover:text-vermillion-light transition-colors">
          Sign in →
        </Link>
      </div>
    )
  }

  const wordCount = countWords(values.body)

  const onSubmit = async (data) => {
    setSubmitError(null)
    try {
      const post = await postsService.create({
        title: data.title,
        content: data.body,
        contentHtml: bodyHtml,
        category: data.category,
        language: data.language,
        isDraft: saveMode === 'draft',
      })
      navigate(`/post/${post._id}`)
    } catch (err) {
      setSubmitError(err.response?.data?.message || err.message || 'Failed to publish')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-16">
          <p className="text-2xs tracking-widest2 uppercase text-ink-600 font-mono mb-4">New work</p>
          <h1 className="font-serif text-5xl text-paper-100 leading-display">Write</h1>
          <div className="w-8 h-px bg-vermillion mt-4" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="Title"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.title && errors.title}
            placeholder="Untitled"
          />

          <div className="grid grid-cols-2 gap-8">
            <SelectDropdown
              label="Form"
              name="category"
              value={values.category}
              onChange={handleChange}
              options={CATEGORIES.slice(1)}
              error={touched.category && errors.category}
            />
            <SelectDropdown
              label="Language"
              name="language"
              value={values.language}
              onChange={handleChange}
              options={LANGUAGES.slice(1)}
              error={touched.language && errors.language}
            />
          </div>

          {/* Rich text editor */}
          <div className="mb-2">
            <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
              Work — max {MAX_WORDS} words
            </label>
            <RichEditor
              value={values.body}
              onChange={(text, html) => {
                handleChange({ target: { name: 'body', value: text } })
                setBodyHtml(html)
              }}
              placeholder="Begin here..."
            />
            {touched.body && errors.body && (
              <p className="mt-2 text-2xs text-vermillion font-mono">{errors.body}</p>
            )}
          </div>

          <div className="mb-10 mt-3">
            <WordCounter count={wordCount} max={MAX_WORDS} />
          </div>

          {submitError && (
            <p className="text-vermillion text-xs font-mono mb-6">{submitError}</p>
          )}

          <div className="flex flex-wrap gap-4 items-center">
            <Button
              type="submit"
              variant="primary"
              loading={isSubmitting && saveMode === 'publish'}
              onClick={() => setSaveMode('publish')}
            >
              Publish
            </Button>
            <Button
              type="submit"
              variant="ghost"
              loading={isSubmitting && saveMode === 'draft'}
              onClick={() => setSaveMode('draft')}
            >
              Save draft
            </Button>
            <Link
              to="/"
              className="text-2xs tracking-widest2 uppercase text-ink-600 hover:text-ink-500 font-mono transition-colors ml-auto"
            >
              Discard
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}