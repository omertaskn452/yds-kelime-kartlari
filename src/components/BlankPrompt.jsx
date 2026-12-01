import { ArrowRight, Blank, Play } from './Icons.jsx'

// Shown when the cards of a pass are over but some cards were left blank.
export default function BlankPrompt({ blank, onSolve, onShowResult }) {
  return (
    <div className="result">
      <div className="result-card blank-prompt">
        <div className="bp-icon"><Blank size={34} /></div>
        <h2 className="bp-title">{blank} kartı boş bıraktın.</h2>
        <p className="result-msg">Şimdi çözmek ister misin?</p>
        <div className="result-actions">
          <button className="btn btn-primary" onClick={onSolve} autoFocus>
            <Play size={16} /> Boşları çöz ({blank})
          </button>
          <button className="btn" onClick={onShowResult}>
            Sonuca geç <ArrowRight size={16} />
          </button>
        </div>
        <p className="bp-note">Verdiğin cevaplar bu turun sonucuna sayılır.</p>
      </div>
    </div>
  )
}
