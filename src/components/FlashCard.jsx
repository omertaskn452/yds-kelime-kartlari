function sizeClass(text) {
  if (text.length > 40) return 'xlong'
  if (text.length > 20) return 'long'
  return ''
}

// The parent gives a new `key` for every card, so a new card always
// starts on its front side without a reverse flip animation.
export default function FlashCard({ front, back, frontLabel, backLabel, flipped, onFlip }) {
  return (
    <div className="card-stage">
      <div
        className={`flashcard${flipped ? ' is-flipped' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={flipped ? `${backLabel}: ${back}` : `${frontLabel}: ${front}`}
        onClick={onFlip}
      >
        <div className="face face-front">
          <span className="face-label">{frontLabel}</span>
          <span className={`face-text ${sizeClass(front)}`}>{front}</span>
          <span className="face-hint">
            <span className="only-touch">Çevirmek için dokun</span>
            <span className="only-pointer">Çevirmek için tıkla</span>
          </span>
        </div>
        <div className="face face-back">
          <span className="face-label">{backLabel}</span>
          <span className={`face-text ${sizeClass(back)}`}>{back}</span>
          <span className="face-hint face-hint-small">{front}</span>
        </div>
      </div>
    </div>
  )
}
