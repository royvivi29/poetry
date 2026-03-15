export default function LikeButton({ liked, count, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`group flex items-center gap-2 text-sm font-mono transition-colors duration-300 ${
        liked ? 'text-vermillion' : 'text-ink-500 hover:text-paper-200'
      }`}
    >
      {/* Minimal heart/mark icon via SVG */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill={liked ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        className="transition-transform duration-200 group-hover:scale-110"
      >
        <path d="M8 13.5S1.5 9.5 1.5 5.5a3 3 0 0 1 6-0.5 3 3 0 0 1 6 0.5c0 4-6.5 8-6.5 8z" />
      </svg>
      <span className="text-xs tracking-wide">{count}</span>
    </button>
  )
}