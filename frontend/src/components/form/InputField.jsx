export function InputField({ label, name, type = 'text', value, onChange, onBlur, error, placeholder, autoComplete }) {
  return (
    <div className="mb-8">
      {label && (
        <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
          {label}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full bg-transparent border-0 border-b text-paper-100 font-serif text-lg outline-none py-3 placeholder-ink-600 transition-colors duration-200 caret-vermillion ${
          error ? 'border-vermillion' : 'border-ink-600 focus:border-paper-300'
        }`}
      />
      {error && <p className="mt-2 text-2xs text-vermillion font-mono">{error}</p>}
    </div>
  )
}