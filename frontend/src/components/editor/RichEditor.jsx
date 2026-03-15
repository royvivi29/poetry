import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Placeholder from '@tiptap/extension-placeholder'
import EditorToolbar from './EditorToolbar'
import { useEffect } from 'react'

export default function RichEditor({ value, onChange, placeholder = 'Begin here...' }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || '',
    onUpdate({ editor }) {
      onChange(editor.getText(), editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'prose-editor min-h-[280px] outline-none font-serif text-lg text-paper-100 leading-loose',
      },
    },
  })

  // Sync external value reset (e.g. after submit)
  useEffect(() => {
    if (editor && value === '') {
      editor.commands.setContent('')
    }
  }, [value, editor])

  return (
    <div className="border-b border-ink-600 focus-within:border-paper-300 transition-colors duration-200 pb-4">
      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}