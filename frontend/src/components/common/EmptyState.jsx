import { Link } from 'react-router-dom'

export default function EmptyState({ message, cta, ctaLink }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
      <div className="w-8 h-px bg-ink-700 mb-2" />
      <p className="font-serif italic text-ink-500 text-xl">
        {message || 'Nothing here yet.'}
      </p>
      {cta && ctaLink && (
        <Link
          to={ctaLink}
          className="mt-4 text-2xs tracking-widest2 uppercase text-paper-200 hover:text-vermillion transition-colors font-mono editorial-link"
        >
          {cta}
        </Link>
      )}
    </div>
  )
}