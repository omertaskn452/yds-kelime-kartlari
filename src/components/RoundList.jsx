import { useRef, useState } from 'react'
import Segmented from './Segmented.jsx'
import SpeakButton from './SpeakButton.jsx'
import { ArrowLeft, ArrowRight, Blank, Check, Cross } from './Icons.jsx'
import { meaningsText } from '../lib/words.js'

const MARKS = {
  ok: { Icon: Check, label: 'Doğru' },
  err: { Icon: Cross, label: 'Yanlış' },
  skip: { Icon: Blank, label: 'Boş' },
}

// Filter buttons in this order. A group with no words has no button.
const GROUPS = ['err', 'skip', 'ok']

// At most this many words on one page of the list.
const PAGE_SIZE = 20

// All cards of the round in the order they came, with the final answer.
// A blank card hides its meaning, so it can still be solved; the user can
// open it with "Anlamı göster".
export default function RoundList({ deck, answers }) {
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(0)
  const [opened, setOpened] = useState(() => new Set())
  const listRef = useRef(null)

  const counts = { ok: 0, err: 0, skip: 0 }
  for (const a of answers) if (a) counts[a]++
  const groups = GROUPS.filter(g => counts[g] > 0)
  // The chosen group can become empty (for example, after solving blanks).
  const active = filter !== 'all' && counts[filter] === 0 ? 'all' : filter

  const options = [
    { value: 'all', label: `Hepsi ${deck.length}` },
    ...groups.map(g => ({ value: g, label: `${MARKS[g].label} ${counts[g]}` })),
  ]
  const rows = deck
    .map((word, i) => ({ word, answer: answers[i] }))
    .filter(r => active === 'all' || r.answer === active)

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pageCount - 1)
  const first = current * PAGE_SIZE
  const pageRows = rows.slice(first, first + PAGE_SIZE)

  function changeFilter(value) {
    setFilter(value)
    setPage(0)
  }

  // Go to another page and show the top of the list.
  function goTo(p) {
    setPage(p)
    const top = listRef.current?.getBoundingClientRect().top
    if (top !== undefined && top < 0) listRef.current.scrollIntoView({ block: 'start' })
  }

  function open(id) {
    setOpened(prev => new Set(prev).add(id))
  }

  return (
    <section className="round-list" ref={listRef}>
      <div className="rl-head">
        <h3>Bu turdaki kelimeler</h3>
        {groups.length > 1 && (
          <Segmented label="Kelimeleri süz" options={options} value={active} onChange={changeFilter} />
        )}
      </div>
      <ul>
        {pageRows.map(({ word, answer }) => {
          const { Icon, label } = MARKS[answer] || MARKS.skip
          const hidden = answer === 'skip' && !opened.has(word.id)
          return (
            <li key={word.id} className={`rl-row is-${answer}`}>
              <span className="rl-mark" role="img" aria-label={label} title={label}>
                <Icon size={16} />
              </span>
              <span className="wl-en rl-en">
                {word.en}
                <SpeakButton text={word.en} className="rl-speak" size={15} />
              </span>
              {hidden ? (
                <button className="link-btn rl-open" onClick={() => open(word.id)}>
                  Anlamı göster
                </button>
              ) : (
                <span className="wl-tr">{meaningsText(word.tr)}</span>
              )}
            </li>
          )
        })}
      </ul>
      {pageCount > 1 && (
        <nav className="rl-pager" aria-label="Liste sayfaları">
          <button
            className="btn"
            onClick={e => { e.currentTarget.blur(); goTo(current - 1) }}
            disabled={current === 0}
          >
            <ArrowLeft size={16} /> Önceki
          </button>
          <span className="rl-page-info">
            <strong>{current + 1} / {pageCount}</strong>
            <small title="Gösterilen kelimeler / toplam">
              {first + 1}–{first + pageRows.length} / {rows.length}
            </small>
          </span>
          <button
            className="btn"
            onClick={e => { e.currentTarget.blur(); goTo(current + 1) }}
            disabled={current === pageCount - 1}
          >
            Sonraki <ArrowRight size={16} />
          </button>
        </nav>
      )}
    </section>
  )
}
