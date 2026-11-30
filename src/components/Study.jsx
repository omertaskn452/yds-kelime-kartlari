import { useEffect, useRef, useState } from 'react'
import FlashCard from './FlashCard.jsx'
import Segmented from './Segmented.jsx'
import Result from './Result.jsx'
import { buildDeck } from '../lib/deck.js'
import { load, save } from '../lib/storage.js'
import { ArrowLeft, Check, Cross, Restart, Undo } from './Icons.jsx'

const COUNT_OPTIONS = [
  { value: 20, label: '20' },
  { value: 30, label: '30' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
  { value: 'all', label: 'Tümü' },
]

const DIRECTION_OPTIONS = [
  { value: 'en-tr', label: 'EN → TR' },
  { value: 'tr-en', label: 'TR → EN' },
]

const LABELS = { en: 'İngilizce', tr: 'Türkçe' }

function savedCount() {
  const v = load('count', 20)
  return COUNT_OPTIONS.some(o => o.value === v) ? v : 20
}

function savedDirection() {
  return load('direction', 'en-tr') === 'tr-en' ? 'tr-en' : 'en-tr'
}

// Remove focus after a mouse click, so a later Space press flips the
// card instead of clicking the same button again.
function blurTarget(e) {
  e.currentTarget.blur()
}

export default function Study({ collection, onExit, onFinish }) {
  const [direction, setDirection] = useState(savedDirection)
  const [count, setCount] = useState(savedCount)
  const [deck, setDeck] = useState(() => buildDeck(collection.words, count))
  const [round, setRound] = useState(0)
  const [review, setReview] = useState(false)
  const [idx, setIdx] = useState(0)
  const [results, setResults] = useState([]) // true = doğru, false = yanlış
  const [flipped, setFlipped] = useState(false)

  const done = deck.length > 0 && idx >= deck.length
  const correct = results.filter(Boolean).length
  const wrong = results.length - correct

  function startRound(words, n, isReview = false) {
    setDeck(buildDeck(words, n))
    setReview(isReview)
    setIdx(0)
    setResults([])
    setFlipped(false)
    setRound(r => r + 1)
    window.scrollTo(0, 0)
  }

  function restart() {
    startRound(collection.words, count)
  }

  function changeCount(n) {
    setCount(n)
    save('count', n)
    startRound(collection.words, n)
  }

  function changeDirection(d) {
    setDirection(d)
    save('direction', d)
    setFlipped(false)
  }

  function mark(isCorrect) {
    if (done) return
    setResults(r => (r.length < deck.length ? [...r, isCorrect] : r))
    setIdx(i => Math.min(i + 1, deck.length))
    setFlipped(false)
  }

  function undo() {
    if (idx === 0 || done) return
    setResults(r => r.slice(0, -1))
    setIdx(i => Math.max(i - 1, 0))
    setFlipped(false)
  }

  function reviewWrong() {
    const wrongWords = deck.filter((_, i) => results[i] === false)
    if (wrongWords.length > 0) startRound(wrongWords, 'all', true)
  }

  // Save the result of a normal round once, when it ends.
  const reportedRound = useRef(-1)
  useEffect(() => {
    if (done && !review && reportedRound.current !== round) {
      reportedRound.current = round
      onFinish({ correct, total: deck.length, at: Date.now() })
    }
  }, [done, review, round, correct, deck.length, onFinish])

  // Keyboard: Space/Enter flip, ← wrong, → right, Backspace/Z undo.
  useEffect(() => {
    function onKey(e) {
      if (done || e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target
      const onCardOrPage =
        t === document.body || (t instanceof HTMLElement && t.classList.contains('flashcard'))

      if ((e.key === ' ' || e.key === 'Enter') && onCardOrPage) {
        e.preventDefault()
        setFlipped(f => !f)
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        setFlipped(f => !f)
      } else if (e.key === 'ArrowLeft' || e.key === '1') {
        e.preventDefault()
        mark(false)
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        e.preventDefault()
        mark(true)
      } else if (e.key === 'Backspace' || e.key === 'z' || e.key === 'Z') {
        e.preventDefault()
        undo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const [fromKey, toKey] = direction === 'en-tr' ? ['en', 'tr'] : ['tr', 'en']
  const card = deck[idx]
  const sides = card ? { en: [card.en], tr: card.tr } : null

  return (
    <div className="page study">
      <header className="topbar">
        <button
          className="icon-btn"
          onClick={onExit}
          aria-label="Koleksiyonlara dön"
          title="Koleksiyonlar"
        >
          <ArrowLeft />
        </button>
        <div className="topbar-title">
          <span className="topbar-kicker">{review ? 'Yanlışları tekrar' : 'Koleksiyon'}</span>
          <h1>{collection.name}</h1>
        </div>
        <button
          className="icon-btn"
          onClick={e => { blurTarget(e); restart() }}
          aria-label="Yeni tur başlat"
          title="Yeni tur (kartları karıştır)"
        >
          <Restart />
        </button>
      </header>

      <div className="controls">
        <Segmented
          label="Yön"
          options={DIRECTION_OPTIONS}
          value={direction}
          onChange={changeDirection}
        />
        <Segmented
          label="Kart sayısı"
          options={COUNT_OPTIONS}
          value={review ? null : count}
          onChange={changeCount}
        />
      </div>

      {done ? (
        <Result
          deck={deck}
          results={results}
          review={review}
          onReviewWrong={reviewWrong}
          onRestart={restart}
          onExit={onExit}
        />
      ) : (
        <>
          <div className="progress">
            <div className="progress-info">
              <span className="progress-count">
                Kart <strong>{idx + 1}</strong> / {deck.length}
              </span>
              <span className="tally">
                <span className="tally-ok"><Check size={14} /> {correct}</span>
                <span className="tally-err"><Cross size={14} /> {wrong}</span>
              </span>
            </div>
            <div className="progress-track">
              {results.map((ok, i) => (
                <span
                  key={i}
                  className={ok ? 'seg ok' : 'seg err'}
                  style={{ width: `${100 / deck.length}%` }}
                />
              ))}
            </div>
          </div>

          <FlashCard
            key={`${round}-${idx}`}
            front={sides[fromKey]}
            back={sides[toKey]}
            frontLabel={LABELS[fromKey]}
            backLabel={LABELS[toKey]}
            flipped={flipped}
            onFlip={() => setFlipped(f => !f)}
          />

          <div className="answer-row">
            <button
              className="answer answer-wrong"
              onClick={e => { blurTarget(e); mark(false) }}
            >
              <Cross size={22} /> Yanlış
            </button>
            <button
              className="answer answer-right"
              onClick={e => { blurTarget(e); mark(true) }}
            >
              <Check size={22} /> Doğru
            </button>
          </div>

          <div className="sub-row">
            <button
              className="link-btn"
              onClick={e => { blurTarget(e); undo() }}
              disabled={idx === 0}
            >
              <Undo size={16} /> Geri al
            </button>
            <span className="kbd-hint">
              <kbd>Boşluk</kbd> çevir · <kbd>←</kbd> yanlış · <kbd>→</kbd> doğru
            </span>
          </div>
        </>
      )}
    </div>
  )
}
