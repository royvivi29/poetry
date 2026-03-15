export default function PostContent({ body, bodyHtml, category }) {
  if (!body && !bodyHtml) return null

  if (bodyHtml) {
    return (
      <div
        className="prose-editor max-w-2xl"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    )
  }

  const isVerse = category === 'poetry' || category === 'prose'

  if (isVerse) {
    const stanzas = body.split(/\n\n+/).filter(Boolean)
    return (
      <div className="max-w-2xl">
        {stanzas.map((stanza, i) => (
          <div key={i} className="mb-8 last:mb-0">
            {stanza.split('\n').map((line, j) => (
              <p key={j} className="font-serif text-lg sm:text-xl text-paper-100 leading-loose">
                {line || <>&nbsp;</>}
              </p>
            ))}
          </div>
        ))}
      </div>
    )
  }

  const paragraphs = body.split(/\n\n+/).filter(Boolean)
  return (
    <div className="max-w-2xl">
      {paragraphs.map((para, i) => (
        <p key={i} className="font-serif text-lg sm:text-xl text-paper-100 leading-literary mb-6 last:mb-0">
          {para.split('\n').map((line, j, arr) => (
            <span key={j}>{line}{j < arr.length - 1 && <br />}</span>
          ))}
        </p>
      ))}
    </div>
  )
}