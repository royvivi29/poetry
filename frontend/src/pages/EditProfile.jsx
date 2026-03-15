import { useState, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { usersService } from '../services/api'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export default function EditProfile() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [bio, setBio] = useState(user?.bio || '')
  const [avatar, setAvatar] = useState(user?.avatar || '')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [pwLoading, setPwLoading] = useState(false)
  const [pwError, setPwError] = useState(null)
  const [pwSuccess, setPwSuccess] = useState(false)

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="font-serif italic text-ink-500 text-lg mb-6">You need to be signed in.</p>
        <Link to="/login" className="text-2xs tracking-widest2 uppercase text-vermillion font-mono">
          Sign in →
        </Link>
      </div>
    )
  }

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be under 5MB')
      return
    }

    setUploading(true)
    setUploadError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', UPLOAD_PRESET)
      formData.append('folder', 'stanzra/avatars')

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        { method: 'POST', body: formData }
      )

      if (!res.ok) throw new Error('Upload failed')

      const data = await res.json()
      setAvatar(data.secure_url)
    } catch (err) {
      setUploadError('Failed to upload image — please try again')
    } finally {
      setUploading(false)
    }
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaveError(null)
    setSaveSuccess(false)
    try {
      const updated = await usersService.updateProfile({ bio, avatar: avatar || null })
      updateUser(updated)
      setSaveSuccess(true)
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setPwError(null)
    setPwSuccess(false)

    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match')
      return
    }
    if (newPassword.length < 8) {
      setPwError('Password must be at least 8 characters')
      return
    }

    setPwLoading(true)
    try {
      await usersService.updatePassword(currentPassword, newPassword)
      setPwSuccess(true)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to update password')
    } finally {
      setPwLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="max-w-xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-2xs tracking-widest2 uppercase text-ink-600 font-mono mb-4">
            <Link to={`/profile/${user.username}`} className="hover:text-paper-200 transition-colors">
              ← Back to profile
            </Link>
          </p>
          <h1 className="font-serif text-5xl text-paper-100 leading-display">Settings</h1>
          <div className="w-8 h-px bg-vermillion mt-4" />
        </div>

        {/* ── Profile section ── */}
        <section className="mb-16 pb-16 border-b border-ink-800">
          <h2 className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-10">
            Profile
          </h2>

          <form onSubmit={handleSaveProfile}>
            {/* Avatar upload */}
            <div className="flex items-center gap-6 mb-10">
              {/* Avatar preview */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-full bg-ink-700 border border-ink-600 flex items-center justify-center overflow-hidden">
                  {avatar ? (
                    <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-serif text-3xl text-paper-200">
                      {user.username?.charAt(0)?.toUpperCase() || '?'}
                    </span>
                  )}
                </div>
                {/* Overlay upload button on avatar */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="absolute inset-0 rounded-full bg-ink-900/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                >
                  <span className="text-paper-200 font-mono text-2xs tracking-widest2 uppercase">
                    {uploading ? '...' : 'Edit'}
                  </span>
                </button>
              </div>

              <div>
                <p className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-2">
                  Profile photo
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="text-2xs tracking-widest2 uppercase px-4 py-2 border border-ink-600 text-ink-400 hover:border-paper-300 hover:text-paper-200 transition-all duration-200 disabled:opacity-30 font-mono"
                >
                  {uploading ? 'Uploading...' : 'Upload photo'}
                </button>
                <p className="text-2xs text-ink-700 font-mono mt-2">
                  JPG, PNG or WebP — max 5MB
                </p>
                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
                {uploadError && (
                  <p className="text-vermillion text-2xs font-mono mt-2">{uploadError}</p>
                )}
                {uploading && (
                  <p className="text-ink-500 text-2xs font-mono mt-2">Uploading to Cloudinary...</p>
                )}
                {avatar && !uploading && (
                  <button
                    type="button"
                    onClick={() => setAvatar('')}
                    className="text-2xs text-ink-600 hover:text-vermillion font-mono mt-2 block transition-colors"
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>

            {/* Bio */}
            <div className="mb-8">
              <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
                Bio <span className="text-ink-700 normal-case tracking-normal">({bio.length}/300)</span>
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={300}
                rows={4}
                placeholder="A few words about yourself..."
                className="literary-textarea w-full"
              />
            </div>

            {saveError && (
              <p className="text-vermillion text-xs font-mono mb-4">{saveError}</p>
            )}
            {saveSuccess && (
              <p className="text-paper-300 text-xs font-mono mb-4">Profile updated.</p>
            )}

            <button
              type="submit"
              disabled={saving || uploading}
              className="text-2xs tracking-widest2 uppercase px-5 py-2.5 border border-paper-300/40 text-paper-200 hover:border-vermillion hover:text-vermillion transition-all duration-200 disabled:opacity-30 font-mono"
            >
              {saving ? 'Saving...' : 'Save profile'}
            </button>
          </form>
        </section>

        {/* ── Password section ── */}
        <section>
          <h2 className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-10">
            Change password
          </h2>

          <form onSubmit={handleChangePassword}>
            <div className="mb-8">
              <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
                Current password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent border-b border-ink-600 focus:border-paper-300 text-paper-100 font-serif text-lg outline-none py-3 placeholder-ink-700 transition-colors caret-vermillion"
              />
            </div>

            <div className="mb-8">
              <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
                New password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full bg-transparent border-b border-ink-600 focus:border-paper-300 text-paper-100 font-serif text-lg outline-none py-3 placeholder-ink-700 transition-colors caret-vermillion"
              />
            </div>

            <div className="mb-8">
              <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
                Confirm new password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                className="w-full bg-transparent border-b border-ink-600 focus:border-paper-300 text-paper-100 font-serif text-lg outline-none py-3 placeholder-ink-700 transition-colors caret-vermillion"
              />
            </div>

            {pwError && (
              <p className="text-vermillion text-xs font-mono mb-4">{pwError}</p>
            )}
            {pwSuccess && (
              <p className="text-paper-300 text-xs font-mono mb-4">Password updated successfully.</p>
            )}

            <button
              type="submit"
              disabled={pwLoading}
              className="text-2xs tracking-widest2 uppercase px-5 py-2.5 border border-paper-300/40 text-paper-200 hover:border-vermillion hover:text-vermillion transition-all duration-200 disabled:opacity-30 font-mono"
            >
              {pwLoading ? 'Updating...' : 'Update password'}
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}