import { useState } from 'react'
import Segmented from './Segmented.jsx'
import { Blank, Check, Cross } from './Icons.jsx'
import { meaningsText } from '../lib/words.js'

const MARKS = {
  ok: { Icon: Check, label: 'Doğru' },
  err: { Icon: Cross, label: 'Yanlış' },
  skip: { Icon: Blank, label: 'Boş' },
}

// Filter buttons in this order. A group with no words has no button.
const GROUPS = ['err', 'skip', 'ok']

// All cards of the round in the order they came, with the final answer.
// A blank card hides its meaning, so it can still be solved; the user can
// open it with "Anlamı göster".
export default function RoundList({ deck, answers }) {
  const [filter, setFilter] = useState('all')
  const [opened, setOpened] = useState(() => new Set())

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

  function open(id) {
    setOpened(prev => new Set(prev).add(id))
  }

  return (
    <section className="round-list">
      <div className="rl-head">
        <h3>Bu turdaki kelimeler</h3>
        {groups.length > 1 && (
          <Segmented label="Kelimeleri süz" options={options} value={active} onChange={setFilter} />
        )}
      </div>
      <ul>
        {rows.map(({ word, answer }) => {
          const { Icon, label } = MARKS[answer] || MARKS.skip
          const hidden = answer === 'skip' && !opened.has(word.id)
          return (
            <li key={word.id} className={`rl-row is-${answer}`}>
              <span className="rl-mark" role="img" aria-label={label} title={label}>
                <Icon size={16} />
              </span>
              <span className="wl-en">{word.en}</span>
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
    </section>
  )
}
