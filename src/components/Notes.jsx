import { useEffect, useState } from 'react'
import TopBar from './TopBar.jsx'
import { ArrowUp } from './Icons.jsx'
import '../notes/notes.css'

// One "Notlarım" page: topic buttons at the top, then the note itself.
export default function Notes({ note, onBack }) {
  const { Page, topics, title } = note
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function jump(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page notes-page">
      <TopBar kicker="Notlarım" title={title} onBack={onBack} />

      <nav className="note-topics" aria-label="Konular">
        {topics.map(t => (
          <button
            key={t.id}
            className="note-topic"
            onClick={e => {
              e.currentTarget.blur()
              jump(t.id)
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <article className="note-sheet">
        <Page />
      </article>

      <button
        className={`icon-btn note-top${showTop ? ' show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Başa dön"
        title="Başa dön"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp />
      </button>
    </div>
  )
}
