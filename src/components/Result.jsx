import { Check, Cross, Restart, ArrowLeft } from './Icons.jsx'
import { meaningsText } from '../lib/words.js'

const RADIUS = 58
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function messageFor(pct) {
  if (pct === 100) return 'Hepsi doğru, harika!'
  if (pct >= 80) return 'Çok iyi gidiyorsun.'
  if (pct >= 50) return 'Fena değil. Yanlışlara bir daha bak.'
  return 'Biraz daha tekrar lazım.'
}

export default function Result({ deck, results, review, onReviewWrong, onRestart, onExit }) {
  const total = deck.length
  const correct = results.filter(Boolean).length
  const wrong = total - correct
  const pct = total ? Math.round((correct / total) * 100) : 0
  const tone = pct >= 80 ? 'great' : pct >= 50 ? 'mid' : 'low'
  const wrongWords = deck.filter((_, i) => results[i] === false)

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
          {messageFor(pct)}
        </p>

        <div className="result-stats">
          <div className="stat stat-ok">
            <span className="stat-num">{correct}</span>
            <span className="stat-label"><Check size={14} /> Doğru</span>
          </div>
          <div className="stat stat-err">
            <span className="stat-num">{wrong}</span>
            <span className="stat-label"><Cross size={14} /> Yanlış</span>
          </div>
          <div className="stat">
            <span className="stat-num">{total}</span>
            <span className="stat-label">Kart</span>
          </div>
        </div>

        <div className="result-actions">
          {wrong > 0 && (
            <button className="btn btn-primary" onClick={onReviewWrong}>
              <Cross size={16} /> Yanlışları tekrar et ({wrong})
            </button>
          )}
          <button className={wrong > 0 ? 'btn' : 'btn btn-primary'} onClick={onRestart}>
            <Restart size={16} /> Yeni tur
          </button>
          <button className="btn btn-ghost" onClick={onExit}>
            <ArrowLeft size={16} /> Koleksiyonlar
          </button>
        </div>
      </div>

      {wrongWords.length > 0 && (
        <section className="wrong-list">
          <h3>
            Yanlış işaretlediklerin <span className="pill pill-err">{wrongWords.length}</span>
          </h3>
          <ul>
            {wrongWords.map(w => (
              <li key={w.id}>
                <span className="wl-en">{w.en}</span>
                <span className="wl-tr">{meaningsText(w.tr)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
