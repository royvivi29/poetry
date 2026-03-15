import { useState, useEffect, useCallback } from 'react'
import { postsService } from '../services/api.js'

export function usePosts(initialFilters = {}) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState(initialFilters)

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v && v !== 'all' && v !== '')
      )
      const result = await postsService.getAll(cleanFilters)
      setPosts(result.data)
    } catch (err) {
      setError(err.message || 'Failed to load posts')
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const toggleLike = async (postId) => {
    try {
      const result = await postsService.like(postId)
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId
            ? { ...p, isLiked: result.liked, likesCount: result.likesCount }
            : p
        )
      )
    } catch (err) {
      console.error(err)
    }
  }

  return { posts, loading, error, filters, updateFilter, refresh: fetchPosts, toggleLike }
}

export function usePost(id) {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    postsService
      .getById(id)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const toggleLike = async () => {
    if (!post) return
    try {
      const result = await postsService.like(post._id)
      setPost((p) => ({ ...p, isLiked: result.liked, likesCount: result.likesCount }))
    } catch (err) {
      console.error(err)
    }
  }

  return { post, loading, error, toggleLike }
}