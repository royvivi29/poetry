import { Link } from 'react-router-dom'
import { formatDateShort } from '../../utils/formatDate'

const CATEGORY_STYLES = {
  poetry: 'text-amber-warm',
  story: 'text-vermillion-light',
  prose: 'text-paper-300',
  flash: 'text-paper-200',
}

export default function PostCard({ post, index = 0 }) {
  if (!post) return null

  const categoryColor = CATEGORY_STYLES[post.category] || 'text-ink-500'

  return (
    <article
      className="post-card-animate group relative border border-ink-800 bg-ink-800/40 hover:bg-ink-800/70 p-6 sm:p-8 transition-all duration-500 hover:border-ink-600"
      style={{ animationDelay: `${(index % 6) * 0.1 + 0.1}s` }}
    >
      {/* Category tag */}
      <div className="flex items-center justify-between mb-5">
        <span className={`text-2xs tracking-widest2 uppercase font-mono ${categoryColor}`}>
          {post.category}
        </span>
        <span className="text-2xs text-ink-600 font-mono">
          {formatDateShort(post.createdAt)}
        </span>
      </div>

      {/* Title */}
      <Link to={`/post/${post._id}`}>
        <h2 className="font-serif text-xl sm:text-2xl text-paper-100 mb-3 leading-display group-hover:text-paper-50 transition-colors duration-300">
          {post.title}
        </h2>
      </Link>

      {/* Excerpt — real API has no excerpt, use content instead */}
      <p className="text-ink-500 text-sm leading-relaxed mb-6 line-clamp-3">
        {post.content || post.excerpt}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <Link
          to={`/profile/${post.author?.username}`}
          className="text-xs text-ink-500 hover:text-paper-200 transition-colors duration-200 editorial-link"
        >
          {post.author?.username}
        </Link>
        <div className="flex items-center gap-4 text-xs text-ink-600 font-mono">
          <span>{post.likesCount} likes</span>
          <span>{post.commentsCount} notes</span>
        </div>
      </div>

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-vermillion transition-all duration-500" />
    </article>
  )
}