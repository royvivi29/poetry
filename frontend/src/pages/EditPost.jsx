import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { postsService } from '../services/api'
import { InputField, TextAreaField, SelectDropdown, WordCounter, Button } from '../components/form/index.jsx'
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

export default function EditPost() {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [fetchLoading, setFetchLoading] = useState(true)
  const [fetchError, setFetchError] = useState(null)
  const [submitError, setSubmitError] = useState(null)
  const [saveMode, setSaveMode] = useState('publish')
  const [notAuthor, setNotAuthor] = useState(false)

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, setValues } =
    useForm(
      { title: '', body: '', category: 'poetry', language: 'en' },
      RULES
    )

  // Fetch existing post and prefill form
  useEffect(() => {
    if (!id) return
    setFetchLoading(true)

    postsService
      .getById(id)
      .then((post) => {
        // Only author can edit
        const authorId = post.author?._id?.toString()
        const currentId = user?._id || user?.id
        if (authorId !== currentId) {
          setNotAuthor(true)
          return
        }

        setValues({
          title: post.title || '',
          body: post.content || '',
          category: post.category || 'poetry',
          language: post.language || 'en',
        })
        setSaveMode(post.isDraft ? 'draft' : 'publish')
      })
      .catch((err) => {
        setFetchError(err.response?.data?.message || 'Failed to load post')
      })
      .finally(() => setFetchLoading(false))
  }, [id, user])

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="font-serif italic text-ink-500 text-lg mb-6">
          You need to be signed in to edit.
        </p>
        <Link to="/login" className="text-2xs tracking-widest2 uppercase text-vermillion font-mono">
          Sign in →
        </Link>
      </div>
    )
  }

  if (fetchLoading) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="font-serif italic text-ink-600 text-base">Loading...</p>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="font-serif italic text-ink-500 text-lg mb-6">{fetchError}</p>
        <Link to="/" className="text-2xs tracking-widest2 uppercase text-vermillion font-mono">
          ← Back home
        </Link>
      </div>
    )
  }

  if (notAuthor) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="font-serif italic text-ink-500 text-lg mb-6">
          You can only edit your own posts.
        </p>
        <Link to="/" className="text-2xs tracking-widest2 uppercase text-vermillion font-mono">
          ← Back home
        </Link>
      </div>
    )
  }

  const wordCount = countWords(values.body)

  const onSubmit = async (data) => {
    setSubmitError(null)
    try {
      await postsService.update(id, {
        title: data.title,
        content: data.body,
        category: data.category,
        language: data.language,
        isDraft: saveMode === 'draft',
      })
      navigate(`/post/${id}`)
    } catch (err) {
      setSubmitError(err.response?.data?.message || err.message || 'Failed to update post')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-16">
          <p className="text-2xs tracking-widest2 uppercase text-ink-600 font-mono mb-4">Editing</p>
          <h1 className="font-serif text-5xl text-paper-100 leading-display">Revise</h1>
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

          <div className="mb-2">
            <TextAreaField
              label={`Work — max ${MAX_WORDS} words`}
              name="body"
              value={values.body}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.body && errors.body}
              placeholder="Begin here..."
              rows={14}
            />
          </div>

          <div className="mb-10">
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
              Update & Publish
            </Button>
            <Button
              type="submit"
              variant="ghost"
              loading={isSubmitting && saveMode === 'draft'}
              onClick={() => setSaveMode('draft')}
            >
              Save as draft
            </Button>
            <Link
              to={`/post/${id}`}
              className="text-2xs tracking-widest2 uppercase text-ink-600 hover:text-ink-500 font-mono transition-colors ml-auto"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}