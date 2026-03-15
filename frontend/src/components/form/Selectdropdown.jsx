export function SelectDropdown({ label, name, value, onChange, options, error }) {
  return (
    <div className="mb-8">
      {label && (
        <label className="block text-2xs tracking-widest2 uppercase text-ink-500 mb-3 font-mono">
          {label}
        </label>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-ink-800 border text-paper-100 font-mono text-sm outline-none py-3 px-3 transition-colors duration-200 appearance-none cursor-pointer ${
          error ? 'border-vermillion' : 'border-ink-600 focus:border-paper-300'
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-ink-800">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-2 text-2xs text-vermillion font-mono">{error}</p>}
    </div>
  )
}