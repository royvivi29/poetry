export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <p className="font-serif italic text-vermillion text-lg">Something went wrong.</p>
      {message && <p className="text-ink-500 text-sm font-mono">{message}</p>}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 text-2xs tracking-widest2 uppercase text-ink-500 hover:text-paper-200 transition-colors font-mono"
        >
          Try again
        </button>
      )}
    </div>
  )
}