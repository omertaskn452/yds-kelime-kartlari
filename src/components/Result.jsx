import { ArrowLeft, Blank, Check, Cross, Play, Restart } from './Icons.jsx'
import RoundList from './RoundList.jsx'

const RADIUS = 58
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function messageFor(pct, wrong) {
  if (pct === 100) return 'Hepsi doğru, harika!'
  if (pct >= 80) return 'Çok iyi gidiyorsun.'
  if (pct >= 50) return `Fena değil. ${wrong > 0 ? 'Yanlışlara' : 'Boşlara'} bir daha bak.`
  return 'Biraz daha tekrar lazım.'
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
  const correct = answers.filter(a => a === 'ok').length
  const wrong = answers.filter(a => a === 'err').length
  const blank = answers.filter(a => a === 'skip').length
  const pct = total ? Math.round((correct / total) * 100) : 0
  const tone = pct >= 80 ? 'great' : pct >= 50 ? 'mid' : 'low'
  // One main button: solve blanks first, then repeat wrong words, then a new round.
  const primary = blank > 0 ? 'blank' : wrong > 0 ? 'wrong' : 'restart'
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
          <button className={btnClass('restart')} onClick={onRestart}>
            <Restart size={16} /> Yeni tur
          </button>
          <button className="btn btn-ghost" onClick={onExit}>
            <ArrowLeft size={16} /> Koleksiyonlar
          </button>
        </div>
      </div>

      {(blank > 0 || wrong > 0) && (
        <div className="next-steps">
          {blank > 0 && (
            <section className="step-card step-skip">
              <h3>
                <Blank size={18} /> Boş bıraktıkların
                <span className="pill pill-soft">{blank}</span>
              </h3>
              <p>
                Bu kartlara cevap vermedin. Şimdi çözersen cevapların bu turun
                sonucuna sayılır.
              </p>
              <button className={btnClass('blank')} onClick={onSolveBlanks}>
                <Play size={16} /> Boşları çöz ({blank})
              </button>
            </section>
          )}
          {wrong > 0 && (
            <section className="step-card step-err">
              <h3>
                <Cross size={18} /> Yanlış işaretlediklerin
                <span className="pill pill-err">{wrong}</span>
              </h3>
              <p>
                Bu kelimeler ayrı bir tekrar turunda sorulur. Bu turun sonucu
                değişmez.
              </p>
              <button className={btnClass('wrong')} onClick={onReviewWrong}>
                <Cross size={16} /> Yanlışları tekrar et ({wrong})
              </button>
            </section>
          )}
        </div>
      )}

      <RoundList deck={deck} answers={answers} />
    </div>
  )
}
