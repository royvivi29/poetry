import { useState, useEffect } from 'react'
import CommentItem from './CommentItem'
import { commentsService } from '../../services/api'
import { useAuth } from '../../hooks/useAuth'
import { Link } from 'react-router-dom'

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    commentsService
      .getByPost(postId)
      .then(setComments)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [postId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return
    setSubmitting(true)
    try {
      const comment = await commentsService.create(postId, newComment.trim())
      setComments((prev) => [...prev, comment])
      setNewComment('')
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteComment = (commentId) => {
    setComments((prev) => prev.filter((c) => c._id !== commentId))
  }

  return (
    <section className="mt-16 pt-12 border-t border-ink-800">
      <h3 className="text-2xs tracking-widest2 uppercase text-ink-500 mb-8 font-mono">
        {comments.length} {comments.length === 1 ? 'Note' : 'Notes'}
      </h3>

      {loading ? (
        <p className="text-ink-600 text-sm font-mono">Loading notes...</p>
      ) : (
        <div className="mb-10">
          {comments.map((c) => (
            <CommentItem
              key={c._id}
              comment={c}
              onDelete={handleDeleteComment}
            />
          ))}
          {comments.length === 0 && (
            <p className="font-serif italic text-ink-600 text-base">
              No notes yet. Be the first to respond.
            </p>
          )}
        </div>
      )}

      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mt-8">
          <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
            Leave a note
          </label>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a thoughtful response..."
            rows={4}
            className="literary-textarea w-full"
          />
          <button
            type="submit"
            disabled={submitting || !newComment.trim()}
            className="mt-4 text-2xs tracking-widest2 uppercase px-5 py-2 border border-paper-300/30 text-paper-200 hover:border-vermillion hover:text-vermillion transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed font-mono"
          >
            {submitting ? 'Publishing...' : 'Publish note'}
          </button>
        </form>
      ) : (
        <p className="font-serif italic text-ink-600 text-sm">
          <Link to="/login" className="text-vermillion-light hover:text-vermillion editorial-link">
            Sign in
          </Link>{' '}
          to leave a note.
        </p>
      )}
    </section>
  )
}