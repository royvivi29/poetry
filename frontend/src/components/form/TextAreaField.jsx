export function TextAreaField({ label, name, value, onChange, onBlur, error, placeholder, rows = 12 }) {
  return (
    <div className="mb-8">
      {label && (
        <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
          {label}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        className={`literary-textarea w-full ${error ? 'border-vermillion' : ''}`}
      />
      {error && <p className="mt-2 text-2xs text-vermillion font-mono">{error}</p>}
    </div>
  )
}