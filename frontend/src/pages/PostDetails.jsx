import { useParams, Link, useNavigate } from 'react-router-dom'
import { usePost } from '../hooks/usePosts'
import { useAuth } from '../hooks/useAuth'
import { postsService } from '../services/api'
import { useState } from 'react'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import PostContent from '../components/post/PostContent'
import LikeButton from '../components/post/LikeButton'
import CommentSection from '../components/post/CommentSection'
import { formatDate } from '../utils/formatDate'

const CATEGORY_LABELS = {
  poetry: 'Poetry',
  story: 'Short Story',
  prose: 'Prose Poem',
  flash: 'Flash Fiction',
}

export default function PostDetails() {
  const { id } = useParams()
  const { post, loading, error, toggleLike } = usePost(id)
  const { user } = useAuth()
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (loading) return <LoadingSpinner message="Fetching work..." />
  if (error) return (
    <div className="max-w-2xl mx-auto px-6 py-24">
      <ErrorMessage message={error} />
    </div>
  )
  if (!post) return null

  const categoryLabel = CATEGORY_LABELS[post.category] || post.category || 'Writing'
  const isAuthor = user?._id === post.author?._id?.toString() ||
                   user?.id === post.author?._id?.toString()

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    setDeleting(true)
    setDeleteError(null)
    try {
      await postsService.delete(id)
      window.location.replace('/')
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Failed to delete post')
      setDeleting(false)
      setConfirmDelete(false)
    }
  }

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="max-w-2xl mx-auto py-20 sm:py-28">

        {/* Back + category */}
        <div className="flex items-center gap-4 mb-12">
          <Link to="/" className="text-2xs text-ink-600 hover:text-paper-200 font-mono tracking-widest2 uppercase transition-colors">
            ← Back
          </Link>
          <span className="text-ink-700 font-mono text-xs">/</span>
          <span className="text-2xs text-ink-600 font-mono tracking-widest2 uppercase">
            {categoryLabel}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-paper-100 leading-display mb-10 text-balance">
          {post.title}
        </h1>

        {/* Author row */}
        <div className="flex items-center gap-6 mb-16 pb-10 border-b border-ink-800">
          <div className="w-10 h-10 rounded-full bg-ink-700 flex items-center justify-center shrink-0 overflow-hidden">
            {post.author?.avatar ? (
              <img src={post.author.avatar} alt={post.author.username} className="w-full h-full object-cover" />
            ) : (
              <span className="font-serif text-base text-paper-200">
                {post.author?.username?.charAt(0)?.toUpperCase() || '?'}
              </span>
            )}
          </div>
          <div>
            <Link
              to={`/profile/${post.author?.username}`}
              className="text-sm text-paper-200 font-mono hover:text-vermillion transition-colors editorial-link block"
            >
              {post.author?.username || 'Anonymous'}
            </Link>
            <p className="text-2xs text-ink-600 font-mono mt-0.5">
              {formatDate(post.createdAt)}
            </p>
          </div>

          {/* Author actions */}
          {isAuthor && (
            <div className="ml-auto flex items-center gap-4">
              <Link
                to={`/post/${id}/edit`}
                className="text-2xs tracking-widest2 uppercase text-ink-500 hover:text-paper-200 font-mono transition-colors"
              >
                Edit
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className={`text-2xs tracking-widest2 uppercase font-mono transition-colors ${
                  confirmDelete
                    ? 'text-vermillion hover:text-vermillion-light'
                    : 'text-ink-600 hover:text-vermillion'
                }`}
              >
                {deleting ? 'Deleting...' : confirmDelete ? 'Confirm delete' : 'Delete'}
              </button>
              {confirmDelete && !deleting && (
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="text-2xs tracking-widest2 uppercase font-mono text-ink-600 hover:text-ink-400 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          )}
        </div>

        {deleteError && (
          <p className="text-vermillion text-xs font-mono mb-6">{deleteError}</p>
        )}

        {/* Content */}
        <PostContent
          body={post.content}
          bodyHtml={post.contentHtml}
          category={post.category}
        />

        {/* Like + report */}
        <div className="mt-16 pt-10 border-t border-ink-800 flex items-center justify-between">
          <LikeButton liked={post.isLiked} count={post.likesCount} onToggle={toggleLike} />
          <button className="text-2xs tracking-widest2 uppercase text-ink-700 hover:text-ink-500 font-mono transition-colors">
            Report
          </button>
        </div>

        <CommentSection postId={id} />
      </div>
    </article>
  )
}