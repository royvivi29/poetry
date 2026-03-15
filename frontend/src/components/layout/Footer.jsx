import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="font-serif italic text-2xl text-paper-100 mb-2">Monotype</p>
            <p className="text-2xs text-ink-500 tracking-widest2 uppercase">
              Short form literary platform
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div className="flex flex-col gap-2">
              <p className="text-2xs text-ink-600 tracking-widest2 uppercase mb-1">Navigate</p>
              <Link to="/" className="text-xs text-ink-500 hover:text-paper-200 transition-colors">Home</Link>
              <Link to="/explore" className="text-xs text-ink-500 hover:text-paper-200 transition-colors">Explore</Link>
              <Link to="/create" className="text-xs text-ink-500 hover:text-paper-200 transition-colors">Write</Link>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-2xs text-ink-600 tracking-widest2 uppercase mb-1">Account</p>
              <Link to="/login" className="text-xs text-ink-500 hover:text-paper-200 transition-colors">Sign in</Link>
              <Link to="/register" className="text-xs text-ink-500 hover:text-paper-200 transition-colors">Join</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-2xs text-ink-600 tracking-wide">
            © {new Date().getFullYear()} Monotype. A place for short form writing.
          </p>
          <p className="text-2xs text-ink-700 italic font-serif">
            "In the margins, we find ourselves."
          </p>
        </div>
      </div>
    </footer>
  )
}