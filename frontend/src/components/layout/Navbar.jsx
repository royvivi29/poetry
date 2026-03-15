import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const navLinkClass = ({ isActive }) =>
    `editorial-link text-2xs tracking-widest2 uppercase transition-colors duration-200 ${
      isActive ? 'text-paper-100' : 'text-ink-500 hover:text-paper-200'
    }`

  const AvatarCircle = () => (
    <div className="w-7 h-7 rounded-full bg-ink-700 border border-ink-600 flex items-center justify-center overflow-hidden shrink-0">
      {user?.avatar ? (
        <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
      ) : (
        <span className="font-serif text-xs text-paper-200">
          {user?.username?.charAt(0)?.toUpperCase() || '?'}
        </span>
      )}
    </div>
  )

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-ink-800 bg-ink-900/95 backdrop-blur-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

        {/* Logotype */}
        <Link to="/" className="font-serif text-xl italic text-paper-100 tracking-tight hover:text-vermillion transition-colors duration-300">
          Monotype
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/explore" className={navLinkClass}>Explore</NavLink>
          {isAuthenticated && (
            <NavLink to="/create" className={navLinkClass}>Write</NavLink>
          )}
        </div>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">

              {user?.username && user.username !== 'undefined' ? (
                <Link to={`/profile/${user.username}`} className="flex items-center gap-2 group">
                  <div className="w-7 h-7 rounded-full bg-ink-700 border border-ink-600 flex items-center justify-center overflow-hidden shrink-0 group-hover:border-ink-500 transition-colors">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-serif text-xs text-paper-200">
                        {user?.username?.charAt(0)?.toUpperCase() || '?'}
                      </span>
                    )}
                  </div>
                  <span className="text-2xs tracking-widest2 uppercase text-ink-500 group-hover:text-paper-200 transition-colors font-mono">
                    {user?.username}
                  </span>
                </Link>
              ) : (
                <div className="flex items-center gap-2">
                  <AvatarCircle />
                  <span className="text-2xs tracking-widest2 uppercase text-ink-500 font-mono">
                    {user?.username}
                  </span>
                </div>
              )}

              <span className="text-ink-700 font-mono text-xs">·</span>

              <button
                onClick={handleLogout}
                className="text-2xs tracking-widest2 uppercase text-ink-600 hover:text-vermillion transition-colors duration-200 font-mono"
              >
                Sign out
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-2xs tracking-widest2 uppercase text-ink-500 hover:text-paper-200 transition-colors duration-200 font-mono"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="text-2xs tracking-widest2 uppercase px-4 py-2 border border-paper-300/30 text-paper-200 hover:border-vermillion hover:text-vermillion transition-all duration-200 font-mono"
              >
                Join
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-paper-200 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="font-mono text-2xs tracking-widest2 uppercase">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-ink-900 border-t border-ink-800 px-6 py-6 flex flex-col gap-5">
          <NavLink to="/explore" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Explore
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/create" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Write
            </NavLink>
          )}

          {isAuthenticated ? (
            <div className="flex flex-col gap-4">
              {user?.username && user.username !== 'undefined' ? (
                <Link
                  to={`/profile/${user.username}`}
                  className="flex items-center gap-2"
                  onClick={() => setMenuOpen(false)}
                >
                  <AvatarCircle />
                  <span className="text-2xs tracking-widest2 uppercase text-ink-400 font-mono">
                    {user?.username}
                  </span>
                </Link>
              ) : (
                <div className="flex items-center gap-2">
                  <AvatarCircle />
                  <span className="text-2xs tracking-widest2 uppercase text-ink-400 font-mono">
                    {user?.username}
                  </span>
                </div>
              )}
              <button
                onClick={handleLogout}
                className="text-left text-2xs tracking-widest2 uppercase text-vermillion font-mono"
              >
                Sign out
              </button>
            </div>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Sign in
              </NavLink>
              <NavLink to="/register" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Join
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  )
}