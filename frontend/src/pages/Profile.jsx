import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { usersService } from '../services/api'
import PostCard from '../components/post/PostCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { formatDate } from '../utils/formatDate'

export default function Profile() {
  const { username } = useParams()
  const { user: currentUser } = useAuth()
  const isOwn = currentUser?.username === username

  const [profileUser, setProfileUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [drafts, setDrafts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username || username === 'undefined') return

    async function fetchProfile() {
      setLoading(true)
      setError(null)
      try {
        const user = await usersService.getByUsername(username)
        setProfileUser(user)

        const userPosts = await usersService.getPosts(user._id)
        setPosts(userPosts.data || [])

        if (isOwn) {
          const userDrafts = await usersService.getDrafts(user._id)
          setDrafts(userDrafts.data || [])
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [username, isOwn])

  if (loading) return <LoadingSpinner message="Loading profile..." />

  if (error) return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <p className="font-serif italic text-ink-500 text-lg">{error}</p>
      <Link to="/" className="text-2xs tracking-widest2 uppercase text-vermillion font-mono mt-6 block">
        ← Back home
      </Link>
    </div>
  )

  if (!profileUser) return null

  const totalLikes = posts.reduce((acc, p) => acc + (p.likesCount || 0), 0)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      {/* Profile header */}
      <div className="border-b border-ink-800 pb-14 mb-14">
        <div className="flex flex-col sm:flex-row gap-8 sm:items-end">
          {/* Avatar */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-ink-700 border border-ink-600 flex items-center justify-center shrink-0 overflow-hidden">
            {profileUser.avatar ? (
              <img src={profileUser.avatar} alt={profileUser.username} className="w-full h-full object-cover" />
            ) : (
              <span className="font-serif text-4xl text-paper-200">
                {profileUser.username?.charAt(0).toUpperCase() || '?'}
              </span>
            )}
          </div>

          <div className="flex-1">
            <h1 className="font-serif text-4xl sm:text-5xl text-paper-100 leading-display mb-3">
              {profileUser.username}
            </h1>
            {profileUser.bio && (
              <p className="font-serif italic text-ink-500 text-base mb-3 max-w-lg leading-literary">
                {profileUser.bio}
              </p>
            )}
            <p className="text-2xs text-ink-600 font-mono tracking-widest2 uppercase">
              Member since {profileUser.createdAt ? formatDate(profileUser.createdAt) : '—'}
            </p>
            {isOwn && (
              <Link
                to={`/profile/${currentUser.username}/edit`}
                className="inline-block mt-3 text-2xs tracking-widest2 uppercase text-ink-600 hover:text-paper-200 font-mono transition-colors border-b border-ink-700 hover:border-paper-300 pb-0.5"
              >
                Edit profile →
              </Link>
            )}
          </div>

          <div className="flex gap-8 text-center sm:text-right">
            <div>
              <p className="font-serif text-3xl text-paper-100">{posts.length}</p>
              <p className="text-2xs text-ink-600 font-mono tracking-widest2 uppercase mt-1">Pieces</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-paper-100">{totalLikes}</p>
              <p className="text-2xs text-ink-600 font-mono tracking-widest2 uppercase mt-1">Likes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Published work */}
      <div>
        <h2 className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-10">
          Published work
        </h2>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-800">
            {posts.map((post, i) => (
              <div key={post._id} className="bg-ink-900">
                <PostCard post={post} index={i} />
              </div>
            ))}
          </div>
        ) : (
          <p className="font-serif italic text-ink-600 text-lg">No published work yet.</p>
        )}
      </div>

      {/* Drafts — only for own profile */}
      {isOwn && (
        <div className="mt-16 pt-12 border-t border-ink-800">
          <h2 className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-6">
            Drafts
          </h2>
          {drafts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-800">
              {drafts.map((draft, i) => (
                <div key={draft._id} className="bg-ink-900">
                  <PostCard post={draft} index={i} />
                </div>
              ))}
            </div>
          ) : (
            <p className="font-serif italic text-ink-700 text-base">No drafts saved.</p>
          )}
        </div>
      )}
    </div>
  )
}