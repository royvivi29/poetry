export function Button({ children, onClick, type = 'button', variant = 'primary', disabled, loading, className = '' }) {
  const variants = {
    primary: 'border border-paper-300/40 text-paper-200 hover:border-vermillion hover:text-vermillion',
    ghost: 'text-ink-500 hover:text-paper-200',
    danger: 'border border-vermillion/40 text-vermillion hover:border-vermillion hover:bg-vermillion/10',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`text-2xs tracking-widest2 uppercase px-5 py-2.5 font-mono transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {loading ? 'Working...' : children}
    </button>
  )
}