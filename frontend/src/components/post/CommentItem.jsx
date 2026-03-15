import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { commentsService } from '../../services/api'
import { formatDateShort } from '../../utils/formatDate'

export default function CommentItem({ comment, onDelete }) {
  const { user } = useAuth()
  const [deleting, setDeleting] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const isAuthor =
    user?._id === comment.author?._id?.toString() ||
    user?.id === comment.author?._id?.toString()

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    setDeleting(true)
    try {
      await commentsService.delete(comment._id)
      onDelete(comment._id)
    } catch (err) {
      console.error(err)
      setDeleting(false)
      setConfirmDelete(false)
    }
  }

  return (
    <div className="py-6 border-b border-ink-800 last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-7 h-7 rounded-full bg-ink-700 flex items-center justify-center shrink-0">
            <span className="font-serif text-xs text-paper-200">
              {comment.author?.username?.charAt(0)?.toUpperCase() || '?'}
            </span>
          </div>
          <div>
            <Link
              to={`/profile/${comment.author?._id}`}
              className="text-xs text-paper-300 font-mono hover:text-vermillion transition-colors"
            >
              {comment.author?.username || 'Anonymous'}
            </Link>
            <span className="text-ink-700 font-mono text-2xs ml-3">
              {formatDateShort(comment.createdAt)}
            </span>
          </div>
        </div>

        {/* Delete — only visible to comment author */}
        {isAuthor && (
          <div className="flex items-center gap-3 shrink-0">
            {confirmDelete && !deleting && (
              <button
                onClick={() => setConfirmDelete(false)}
                className="text-2xs tracking-widest2 uppercase font-mono text-ink-600 hover:text-ink-400 transition-colors"
              >
                Cancel
              </button>
            )}
            <button
              onClick={handleDelete}
              disabled={deleting}
              className={`text-2xs tracking-widest2 uppercase font-mono transition-colors ${
                confirmDelete
                  ? 'text-vermillion'
                  : 'text-ink-700 hover:text-vermillion'
              }`}
            >
              {deleting ? 'Deleting...' : confirmDelete ? 'Confirm' : 'Delete'}
            </button>
          </div>
        )}
      </div>

      <p className="font-serif text-paper-300 text-sm leading-literary pl-10">
        {comment.body}
      </p>
    </div>
  )
}