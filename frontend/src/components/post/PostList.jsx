import PostCard from './PostCard'
import LoadingSpinner from '../common/LoadingSpinner'
import ErrorMessage from '../common/ErrorMessage'
import EmptyState from '../common/EmptyState'

export default function PostList({ posts, loading, error, onRetry }) {
  if (loading) return <LoadingSpinner message="Loading work..." />

  if (error) return (
    <ErrorMessage message={error} onRetry={onRetry} />
  )

  if (!posts || posts.length === 0) return (
    <EmptyState
      title="No pieces here yet."
      message="Be the first to publish something."
    />
  )

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post, index) => (
        <PostCard
          key={post._id}
          post={post}
          index={index}
        />
      ))}
    </div>
  )
}