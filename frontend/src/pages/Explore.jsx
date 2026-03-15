import { useState, useEffect } from 'react'
import { usePosts } from '../hooks/usePosts'
import { useDebounce } from '../hooks/useDebounce'
import PostList from '../components/post/PostList'
import { CATEGORIES, LANGUAGES } from '../utils/constants'

export default function Explore() {
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput, 400)

  const { posts, loading, error, filters, updateFilter, refresh } = usePosts()

  useEffect(() => {
    if (debouncedSearch.trim() === '') {
      updateFilter('search', undefined)
    } else {
      updateFilter('search', debouncedSearch)
    }
  }, [debouncedSearch])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      {/* Header */}
      <div className="mb-14 border-b border-ink-800 pb-14">
        <p className="text-2xs tracking-widest2 uppercase text-ink-600 font-mono mb-4">Archive</p>
        <h1 className="font-serif text-5xl sm:text-6xl text-paper-100 leading-display mb-8">
          Explore
        </h1>

        {/* Search — editorial style */}
        <div className="relative max-w-2xl">
          <label className="block text-2xs tracking-widest2 uppercase text-ink-600 font-mono mb-3">
            Search work, authors, fragments
          </label>
          <div className="flex items-center border-b border-ink-600 focus-within:border-paper-300 transition-colors duration-300">
            <span className="font-serif italic text-ink-600 text-2xl mr-3 select-none">→</span>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Begin typing..."
              className="flex-1 bg-transparent text-paper-100 font-serif text-xl outline-none py-3 placeholder-ink-700 caret-vermillion"
            />
            {searchInput && (
              <button
                onClick={() => setSearchInput('')}
                className="text-ink-600 hover:text-paper-200 text-xs font-mono tracking-wider transition-colors ml-2"
              >
                clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap gap-8 items-center mb-10">
        <div className="flex flex-wrap gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => updateFilter('category', cat.value)}
              className={`text-2xs tracking-widest2 uppercase font-mono pb-1 border-b transition-all duration-200 ${
                (filters.category === cat.value) || (!filters.category && cat.value === 'all')
                  ? 'text-paper-100 border-vermillion'
                  : 'text-ink-600 border-transparent hover:text-ink-500 hover:border-ink-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <span className="text-2xs text-ink-700 uppercase tracking-widest2 font-mono">Lang:</span>
          <select
            value={filters.language || 'all'}
            onChange={(e) => updateFilter('language', e.target.value)}
            className="bg-ink-800 text-xs font-mono text-paper-200 border border-ink-600 px-3 py-1.5 outline-none cursor-pointer"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value} className="bg-ink-800">
                {lang.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      {!loading && (
        <p className="text-2xs text-ink-600 font-mono mb-6 tracking-wide">
          {posts.length} piece{posts.length !== 1 ? 's' : ''}
          {debouncedSearch ? ` matching "${debouncedSearch}"` : ''}
        </p>
      )}

      <PostList posts={posts} loading={loading} error={error} onRetry={refresh} />
    </div>
  )
}