import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mg_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('mg_token')
      localStorage.removeItem('mg_user')
    }
    return Promise.reject(err)
  }
)

export const postsService = {
  async getAll(params = {}) {
    const { data } = await api.get('/posts', { params })
    return data
  },

  async getById(id) {
    const { data } = await api.get(`/posts/${id}`)
    return data.data
  },

  async create(payload) {
    const { data } = await api.post('/posts', payload)
    return data.data
  },

  async update(id, payload) {
    const { data } = await api.patch(`/posts/${id}`, payload)
    return data.data
  },

  async delete(id) {
    await api.delete(`/posts/${id}`)
  },

  async like(id) {
    const { data } = await api.post(`/posts/${id}/like`)
    return data
  },

  async report(id) {
    const { data } = await api.post(`/posts/${id}/report`)
    return data
  },
}

export const authService = {
  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  async register(name, email, password) {
    const { data } = await api.post('/auth/register', {
      username: name,
      email,
      password,
    })
    return data
  },

  async getMe() {
    const { data } = await api.get('/auth/me')
    return data.user
  },

  async forgotPassword(email) {
    const { data } = await api.post('/auth/forgot-password', { email })
    return data
  },

  async resetPassword(token, password) {
    const { data } = await api.post(`/auth/reset-password/${token}`, { password })
    return data
  },
}

export const commentsService = {
  async getByPost(postId, params = {}) {
    const { data } = await api.get(`/posts/${postId}/comments`, { params })
    return data.data
  },

  async create(postId, body) {
    const { data } = await api.post(`/posts/${postId}/comments`, { body })
    return data.data
  },

  async delete(commentId) {
    await api.delete(`/comments/${commentId}`)
  },
}

export const usersService = {
  async getByUsername(username) {
    const { data } = await api.get(`/users/username/${username}`)
    return data.data
  },

  async getPostsByUsername(username) {
    const user = await this.getByUsername(username)
    const { data } = await api.get(`/users/${user._id}/posts`)
    return data
  },

  async getDraftsByUsername(username) {
    const user = await this.getByUsername(username)
    const { data } = await api.get(`/users/${user._id}/drafts`)
    return data
  },

  async getById(id) {
    const { data } = await api.get(`/users/${id}`)
    return data.data
  },

  async getPosts(id, params = {}) {
    const { data } = await api.get(`/users/${id}/posts`, { params })
    return data
  },

  async getDrafts(id, params = {}) {
    const { data } = await api.get(`/users/${id}/drafts`, { params })
    return data
  },

  async updateProfile(payload) {
    const { data } = await api.patch('/users/me/profile', payload)
    return data.data
  },

  async updatePassword(currentPassword, newPassword) {
    const { data } = await api.patch('/users/me/password', { currentPassword, newPassword })
    return data
  },
}

export default api