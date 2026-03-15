import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { usePosts } from '../hooks/usePosts'
import PostList from '../components/post/PostList'
import { CATEGORIES, LANGUAGES, WEEKLY_PROMPTS } from '../utils/constants'

const prompt = WEEKLY_PROMPTS[new Date().getDay() % WEEKLY_PROMPTS.length]

export default function Home() {
  const { posts, loading, error, filters, updateFilter, refresh } = usePosts()
  const location = useLocation()

  useEffect(() => {
    if (location.state?.refresh) {
      refresh()
    }
  }, [location.state])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(192,57,43,0.06),transparent)]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-32 relative">
          <div className="max-w-3xl">
            <p className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
              Monotype — a short form journal
            </p>
            <h1
              className="font-serif text-5xl sm:text-7xl lg:text-8xl text-paper-100 leading-display mb-6 opacity-0 animate-fade-up"
              style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
            >
              Words<br />
              <em className="text-vermillion not-italic">at their</em><br />
              limit.
            </h1>
            <p
              className="font-serif italic text-paper-300 text-lg sm:text-xl leading-literary max-w-xl mb-10 opacity-0 animate-fade-up"
              style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
            >
              A literary platform for poetry and short fiction.{' '}
              Five hundred words. Not one more.
            </p>
            <div
              className="flex flex-wrap gap-4 opacity-0 animate-fade-up"
              style={{ animationDelay: '0.55s', animationFillMode: 'forwards' }}
            >
              <Link
                to="/create"
                className="text-2xs tracking-widest2 uppercase px-6 py-3 bg-vermillion text-paper-50 hover:bg-vermillion-dark transition-colors duration-200 font-mono"
              >
                Start writing
              </Link>
              <Link
                to="/explore"
                className="text-2xs tracking-widest2 uppercase px-6 py-3 border border-ink-600 text-ink-500 hover:border-paper-300 hover:text-paper-200 transition-all duration-200 font-mono"
              >
                Explore work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly prompt */}
      <section className="border-b border-ink-800 bg-ink-800/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row gap-4 sm:items-center">
          <span className="text-2xs tracking-widest2 uppercase text-vermillion font-mono shrink-0">
            This week's prompt
          </span>
          <p className="font-serif italic text-paper-200 text-base sm:text-lg">"{prompt}"</p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-10">
          <h2 className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono">
            Recent work
          </h2>
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex gap-3 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => updateFilter('category', cat.value)}
                  className={`text-2xs tracking-widest2 uppercase font-mono transition-colors duration-200 ${
                    filters.category === cat.value || (!filters.category && cat.value === 'all')
                      ? 'text-paper-100'
                      : 'text-ink-600 hover:text-ink-500'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="w-px h-4 bg-ink-700 hidden sm:block" />
            <select
              value={filters.language || 'all'}
              onChange={(e) => updateFilter('language', e.target.value)}
              className="bg-transparent text-2xs tracking-widest2 uppercase font-mono text-ink-500 border-0 outline-none cursor-pointer hover:text-paper-200 transition-colors"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value} className="bg-ink-800 text-paper-100 normal-case text-sm tracking-normal">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <PostList posts={posts} loading={loading} error={error} onRetry={refresh} />
      </section>
    </div>
  )
}