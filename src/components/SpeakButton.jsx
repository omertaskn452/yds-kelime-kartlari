import { useState } from 'react'
import { Speaker } from './Icons.jsx'
import { canSpeak, speak } from '../lib/speech.js'

// A small button that reads an English word aloud. It does nothing else:
// a click on it does not flip the card or open a row.
export default function SpeakButton({ text, className = '', size = 18 }) {
  const [speaking, setSpeaking] = useState(false)
  if (!canSpeak) return null

  function onClick(e) {
    e.stopPropagation()
    e.currentTarget.blur()
    setSpeaking(true)
    speak(text, () => setSpeaking(false))
  }

  return (
    <button
      type="button"
      className={`speak-btn${speaking ? ' is-speaking' : ''} ${className}`}
      onClick={onClick}
      aria-label={`Telaffuzu dinle: ${text}`}
      title="Telaffuzu dinle"
    >
      <Speaker size={size} />
    </button>
  )
}
