import { ArrowLeft, Blank, Check, Cross, Play, Restart } from './Icons.jsx'
import { meaningsText } from '../lib/words.js'

const RADIUS = 58
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function messageFor(pct, wrong) {
  if (pct === 100) return 'Hepsi doğru, harika!'
  if (pct >= 80) return 'Çok iyi gidiyorsun.'
  if (pct >= 50) return `Fena değil. ${wrong > 0 ? 'Yanlışlara' : 'Boşlara'} bir daha bak.`
  return 'Biraz daha tekrar lazım.'
}

function WordList({ title, pillClass, words }) {
  if (words.length === 0) return null
  return (
    <section className="wrong-list">
      <h3>
        {title} <span className={`pill ${pillClass}`}>{words.length}</span>
      </h3>
      <ul>
        {words.map(w => (
          <li key={w.id}>
            <span className="wl-en">{w.en}</span>
            <span className="wl-tr">{meaningsText(w.tr)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

// answers: one value per card in `deck`: 'ok', 'err' or 'skip'.
// A blank card counts as not correct, like on the exam.
export default function Result({
  deck,
  answers,
  review,
  onReviewWrong,
  onSolveBlanks,
  onRestart,
  onExit,
}) {
  const total = deck.length
  const wrongWords = deck.filter((_, i) => answers[i] === 'err')
  const blankWords = deck.filter((_, i) => answers[i] === 'skip')
  const correct = answers.filter(a => a === 'ok').length
  const wrong = wrongWords.length
  const blank = blankWords.length
  const pct = total ? Math.round((correct / total) * 100) : 0
  const tone = pct >= 80 ? 'great' : pct >= 50 ? 'mid' : 'low'
  const primary = wrong > 0 ? 'wrong' : blank > 0 ? 'blank' : 'restart'
  const btnClass = key => (key === primary ? 'btn btn-primary' : 'btn')

  return (
    <div className="result">
      <div className={`result-card tone-${tone}`}>
        <div className="ring">
          <svg viewBox="0 0 140 140" aria-hidden="true">
            <circle className="ring-track" cx="70" cy="70" r={RADIUS} />
            <circle
              className="ring-fill"
              cx="70"
              cy="70"
              r={RADIUS}
              style={{
                '--c': CIRCUMFERENCE,
                strokeDasharray: CIRCUMFERENCE,
                strokeDashoffset: CIRCUMFERENCE * (1 - pct / 100),
                // A round line cap would still draw a dot at 0%.
                opacity: pct === 0 ? 0 : 1,
              }}
            />
          </svg>
          <div className="ring-label">
            <span className="ring-pct">%{pct}</span>
            <span className="ring-sub">başarı</span>
          </div>
        </div>

        <p className="result-msg">
          {review ? 'Tekrar turu bitti. ' : ''}
          {messageFor(pct, wrong)}
        </p>

        <div className={`result-stats${blank > 0 ? ' four' : ''}`}>
          <div className="stat stat-ok">
            <span className="stat-num">{correct}</span>
            <span className="stat-label"><Check size={14} /> Doğru</span>
          </div>
          <div className="stat stat-err">
            <span className="stat-num">{wrong}</span>
            <span className="stat-label"><Cross size={14} /> Yanlış</span>
          </div>
          {blank > 0 && (
            <div className="stat stat-skip">
              <span className="stat-num">{blank}</span>
              <span className="stat-label"><Blank size={14} /> Boş</span>
            </div>
          )}
          <div className="stat">
            <span className="stat-num">{total}</span>
            <span className="stat-label">Kart</span>
          </div>
        </div>

        <div className="result-actions">
          {wrong > 0 && (
            <button className={btnClass('wrong')} onClick={onReviewWrong}>
              <Cross size={16} /> Yanlışları tekrar et ({wrong})
            </button>
          )}
          {blank > 0 && (
            <button className={btnClass('blank')} onClick={onSolveBlanks}>
              <Play size={16} /> Boşları çöz ({blank})
            </button>
          )}
          <button className={btnClass('restart')} onClick={onRestart}>
            <Restart size={16} /> Yeni tur
          </button>
          <button className="btn btn-ghost" onClick={onExit}>
            <ArrowLeft size={16} /> Koleksiyonlar
          </button>
        </div>
      </div>

      <WordList title="Yanlış işaretlediklerin" pillClass="pill-err" words={wrongWords} />
      <WordList title="Boş bıraktıkların" pillClass="pill-soft" words={blankWords} />
    </div>
  )
}
