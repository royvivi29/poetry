export default function EditorToolbar({ editor }) {
  if (!editor) return null

  const btn = (action, label, isActive = false) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault()
        action()
      }}
      className={`px-2 py-1 font-mono text-xs transition-colors duration-150 ${
        isActive
          ? 'text-vermillion border-b border-vermillion'
          : 'text-ink-500 hover:text-paper-200'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="flex flex-wrap gap-1 items-center border-b border-ink-700 pb-3 mb-4">
      {btn(
        () => editor.chain().focus().toggleBold().run(),
        'B',
        editor.isActive('bold')
      )}
      {btn(
        () => editor.chain().focus().toggleItalic().run(),
        'I',
        editor.isActive('italic')
      )}
      {btn(
        () => editor.chain().focus().toggleUnderline().run(),
        'U',
        editor.isActive('underline')
      )}

      <div className="w-px h-4 bg-ink-700 mx-1" />

      {btn(
        () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        'H1',
        editor.isActive('heading', { level: 2 })
      )}
      {btn(
        () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        'H2',
        editor.isActive('heading', { level: 3 })
      )}

      <div className="w-px h-4 bg-ink-700 mx-1" />

      {btn(
        () => editor.chain().focus().toggleBlockquote().run(),
        '" "',
        editor.isActive('blockquote')
      )}

      <div className="w-px h-4 bg-ink-700 mx-1" />

      {btn(
        () => editor.chain().focus().setTextAlign('left').run(),
        '⬛←',
        editor.isActive({ textAlign: 'left' })
      )}
      {btn(
        () => editor.chain().focus().setTextAlign('center').run(),
        '⬛↔',
        editor.isActive({ textAlign: 'center' })
      )}
      {btn(
        () => editor.chain().focus().setTextAlign('right').run(),
        '⬛→',
        editor.isActive({ textAlign: 'right' })
      )}
    </div>
  )
}