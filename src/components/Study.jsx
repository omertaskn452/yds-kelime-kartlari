import { useEffect, useRef, useState } from 'react'
import FlashCard from './FlashCard.jsx'
import Segmented from './Segmented.jsx'
import Result from './Result.jsx'
import { buildDeck, shuffle } from '../lib/deck.js'
import { getWordProgress, loadProgress, recordAnswer, setWordProgress } from '../lib/progress.js'
import { load, save } from '../lib/storage.js'
import { speak } from '../lib/speech.js'
import { ArrowLeft, Blank, Check, Cross, Restart, Undo } from './Icons.jsx'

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

// One round of study.
// - answers: one value per card in `deck`: 'ok' (doğru), 'err' (yanlış),
//   'skip' (boş) or null (not answered yet).
// - order: the cards of the current pass, as indexes into `deck`. Pass 1
//   shows all cards. A later pass ("Boşları çöz" on the result page) shows
//   only the cards left blank, and its answers replace "boş" in the same round.
// - history: one entry per answer in this pass, for "Geri al". It also keeps
//   the word's saved progress from before the answer, so undo can restore it.
// - phase: 'cards' → 'result' when the cards of the pass are over.
function newRun(deck, review = false) {
  return {
    deck,
    review,
    answers: deck.map(() => null),
    order: deck.map((_, i) => i),
    pass: 1,
    pos: 0,
    history: [],
    phase: 'cards',
  }
}

function countAnswers(answers) {
  const tally = { ok: 0, err: 0, skip: 0 }
  for (const a of answers) if (a) tally[a]++
  return tally
}

export default function Study({ collection, onExit, onFinish }) {
  const [direction, setDirection] = useState(savedDirection)
  const [count, setCount] = useState(savedCount)
  // A normal round mixes unseen, wrong and known words (see MIX in deck.js).
  const mixedDeck = n => buildDeck(collection.words, n, loadProgress(collection.id))
  const [run, setRun] = useState(() => newRun(mixedDeck(count)))
  const [round, setRound] = useState(0)
  const [flipped, setFlipped] = useState(false)
  // True when the back of this card was shown. Then the answer is known, so
  // the card can no longer be left blank.
  const [seen, setSeen] = useState(false)

  const { deck, answers, order, pos, phase, review } = run
  const tally = countAnswers(answers)
  const blankPass = run.pass > 1

  function resetCard(wasSeen = false) {
    setFlipped(false)
    setSeen(wasSeen)
  }

  function startRound(deck, isReview = false) {
    setRun(newRun(deck, isReview))
    setRound(r => r + 1)
    resetCard()
    window.scrollTo(0, 0)
  }

  function restart() {
    startRound(mixedDeck(count))
  }

  function changeCount(n) {
    setCount(n)
    save('count', n)
    startRound(mixedDeck(n))
  }

  function changeDirection(d) {
    setDirection(d)
    save('direction', d)
    setFlipped(false)
  }

  function flip() {
    setFlipped(f => !f)
    setSeen(true)
  }

  function answer(value) {
    if (phase !== 'cards') return
    if (value === 'skip' && seen) return
    const card = order[pos]
    const word = deck[card]
    const prevProgress = getWordProgress(collection.id, word.en)
    recordAnswer(collection.id, word.en, value)
    setRun(r => {
      if (r.phase !== 'cards' || r.order[r.pos] !== card) return r
      const next = r.answers.slice()
      next[card] = value
      const nextPos = r.pos + 1
      return {
        ...r,
        answers: next,
        history: [...r.history, { card, prev: r.answers[card], seen, prevProgress }],
        pos: nextPos,
        phase: nextPos >= r.order.length ? 'result' : 'cards',
      }
    })
    resetCard()
  }

  function undo() {
    if (phase !== 'cards' || run.history.length === 0) return
    const last = run.history[run.history.length - 1]
    setWordProgress(collection.id, deck[last.card].en, last.prevProgress)
    setRun(r => {
      if (r.phase !== 'cards' || r.history.length === 0) return r
      const entry = r.history[r.history.length - 1]
      const next = r.answers.slice()
      next[entry.card] = entry.prev
      return { ...r, answers: next, history: r.history.slice(0, -1), pos: r.pos - 1 }
    })
    resetCard(last.seen)
  }

  // Show the blank cards again, in a new order, in the same round.
  function solveBlanks() {
    const blanks = answers.flatMap((a, i) => (a === 'skip' ? [i] : []))
    if (blanks.length === 0) return
    const nextOrder = shuffle(blanks)
    setRun(r => ({ ...r, order: nextOrder, pass: r.pass + 1, pos: 0, history: [], phase: 'cards' }))
    resetCard()
    window.scrollTo(0, 0)
  }

  function reviewWrong() {
    const wrongWords = deck.filter((_, i) => answers[i] === 'err')
    if (wrongWords.length > 0) startRound(shuffle(wrongWords), true)
  }

  // Save the result of a normal round when its result screen opens. Blank
  // cards solved later from the result screen update it again.
  const reported = useRef('')
  useEffect(() => {
    const key = `${round}:${run.pass}`
    if (phase === 'result' && !review && reported.current !== key) {
      reported.current = key
      onFinish({ correct: tally.ok, total: deck.length, at: Date.now() })
    }
  }, [phase, review, round, run.pass, tally.ok, deck.length, onFinish])

  // Keyboard: Space/Enter/↑ flip, ← wrong, ↓/B blank, → right, S listen,
  // Backspace/Z undo.
  useEffect(() => {
    function onKey(e) {
      if (phase !== 'cards' || e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target
      const onCardOrPage =
        t === document.body || (t instanceof HTMLElement && t.classList.contains('flashcard'))

      if ((e.key === ' ' || e.key === 'Enter') && onCardOrPage) {
        e.preventDefault()
        flip()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        flip()
      } else if (e.key === 'ArrowLeft' || e.key === '1') {
        e.preventDefault()
        answer('err')
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        e.preventDefault()
        answer('ok')
      } else if (e.key === 'ArrowDown' || e.key === 'b' || e.key === 'B') {
        e.preventDefault()
        answer('skip')
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault()
        if (speakText) speak(speakText)
      } else if (e.key === 'Backspace' || e.key === 'z' || e.key === 'Z') {
        e.preventDefault()
        undo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const [fromKey, toKey] = direction === 'en-tr' ? ['en', 'tr'] : ['tr', 'en']
  const card = phase === 'cards' ? deck[order[pos]] : null
  const sides = card ? { en: [card.en], tr: card.tr } : null
  // The English word can be heard when it does not give the answer away:
  // always in EN → TR, and in TR → EN only after the card is flipped.
  const speakText = card && (direction === 'en-tr' || flipped) ? card.en : null

  let kicker = 'Koleksiyon'
  if (review) kicker = 'Yanlışları tekrar'
  if (blankPass && phase === 'cards') kicker = 'Boş kartlar'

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
          <span className="topbar-kicker">{kicker}</span>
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

      {phase === 'result' && (
        <Result
          deck={deck}
          answers={answers}
          review={review}
          onReviewWrong={reviewWrong}
          onSolveBlanks={solveBlanks}
          onRestart={restart}
          onExit={onExit}
        />
      )}

      {phase === 'cards' && (
        <>
          <div className="progress">
            <div className="progress-info">
              <span className="progress-count">
                {blankPass ? 'Boş kart' : 'Kart'} <strong>{pos + 1}</strong> / {order.length}
              </span>
              <span className="tally">
                <span className="tally-ok" title="Doğru"><Check size={14} /> {tally.ok}</span>
                <span className="tally-err" title="Yanlış"><Cross size={14} /> {tally.err}</span>
                <span className="tally-skip" title="Boş"><Blank size={14} /> {tally.skip}</span>
              </span>
            </div>
            <div className="progress-track">
              {order.slice(0, pos).map((c, i) => (
                <span
                  key={i}
                  className={`seg ${answers[c]}`}
                  style={{ width: `${100 / order.length}%` }}
                />
              ))}
            </div>
          </div>

          <FlashCard
            key={`${round}-${run.pass}-${pos}`}
            front={sides[fromKey]}
            back={sides[toKey]}
            frontLabel={LABELS[fromKey]}
            backLabel={LABELS[toKey]}
            flipped={flipped}
            onFlip={flip}
            speakText={speakText}
          />

          <div className="answer-row">
            <button
              className="answer answer-wrong"
              onClick={e => { blurTarget(e); answer('err') }}
            >
              <Cross size={22} /> Yanlış
            </button>
            <button
              className="answer answer-skip"
              onClick={e => { blurTarget(e); answer('skip') }}
              disabled={seen}
              title={seen ? 'Cevabı gördün. Doğru ya da yanlış seç.' : 'Boş bırak, tur sonunda çöz'}
            >
              <Blank size={20} /> Boş
            </button>
            <button
              className="answer answer-right"
              onClick={e => { blurTarget(e); answer('ok') }}
            >
              <Check size={22} /> Doğru
            </button>
          </div>

          <div className="sub-row">
            <button
              className="link-btn"
              onClick={e => { blurTarget(e); undo() }}
              disabled={run.history.length === 0}
            >
              <Undo size={16} /> Geri al
            </button>
            <span className="kbd-hint">
              <kbd>Boşluk</kbd> çevir · <kbd>←</kbd> yanlış · <kbd>↓</kbd> boş · <kbd>→</kbd> doğru · <kbd>S</kbd> dinle
            </span>
          </div>
        </>
      )}
    </div>
  )
}
