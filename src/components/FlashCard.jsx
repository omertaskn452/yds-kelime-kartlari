import SpeakButton from './SpeakButton.jsx'

function sizeClass(lines) {
  const total = lines.join('; ').length
  if (lines.length > 1) return lines.length >= 3 || total > 50 ? 'xlong' : 'long'
  if (total > 40) return 'xlong'
  if (total > 20) return 'long'
  return ''
}

// One meaning → plain text. Several meanings → numbered list.
function FaceText({ lines }) {
  const cls = `face-text ${sizeClass(lines)}`
  if (lines.length === 1) return <span className={cls}>{lines[0]}</span>
  return (
    <ol className={`${cls} meanings`}>
      {lines.map((line, i) => <li key={i}>{line}</li>)}
    </ol>
  )
}

// `front` and `back` are lists of lines. The parent gives a new `key` for
// every card, so a new card always starts on its front side without a
// reverse flip animation.
// `speakText`: the English word for the speaker button, or null for no
// button. The button is only on the side that is visible now.
export default function FlashCard({ front, back, frontLabel, backLabel, flipped, onFlip, speakText }) {
  const frontText = front.join('; ')
  const backText = back.join('; ')
  const speaker = side =>
    speakText && flipped === (side === 'back') ? (
      <SpeakButton text={speakText} className="face-speak" size={20} />
    ) : null

  return (
    <div className="card-stage">
      <div
        className={`flashcard${flipped ? ' is-flipped' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={flipped ? `${backLabel}: ${backText}` : `${frontLabel}: ${frontText}`}
        onClick={onFlip}
      >
        <div className="face face-front">
          <span className="face-label">{frontLabel}</span>
          {speaker('front')}
          <FaceText lines={front} />
          <span className="face-hint">
            <span className="only-touch">Çevirmek için dokun</span>
            <span className="only-pointer">Çevirmek için tıkla</span>
          </span>
        </div>
        <div className="face face-back">
          <span className="face-label">{backLabel}</span>
          {speaker('back')}
          <FaceText lines={back} />
          <span className="face-hint face-hint-small">{frontText}</span>
        </div>
      </div>
    </div>
  )
}
