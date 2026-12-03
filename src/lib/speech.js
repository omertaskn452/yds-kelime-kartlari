// Reads English words aloud with the browser's own voice (Web Speech API).
// It is free and needs no key or server. The voice depends on the device:
// we pick the best American English voice we can find.

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined

export const canSpeak = Boolean(synth && typeof window.SpeechSynthesisUtterance === 'function')

const LANG = 'en-US'
const RATE = 0.9 // a little slower than normal, easier to follow

// Voice names that usually sound natural, best first.
// "Natural": Microsoft Edge online voices. "Google US English": Chrome.
// "Samantha" / "Enhanced" / "Premium": Apple devices.
const PREFERRED = ['natural', 'google us english', 'samantha', 'enhanced', 'premium', 'neural']

const langOf = voice => (voice.lang || '').replace('_', '-').toLowerCase()

function score(voice) {
  const name = voice.name.toLowerCase()
  const i = PREFERRED.findIndex(p => name.includes(p))
  return i < 0 ? PREFERRED.length : i
}

let chosen = null

function pickVoice() {
  const voices = synth.getVoices()
  const us = voices.filter(v => langOf(v) === 'en-us')
  const english = voices.filter(v => langOf(v).startsWith('en'))
  const pool = us.length ? us : english
  chosen = pool.length ? [...pool].sort((a, b) => score(a) - score(b))[0] : null
}

if (canSpeak) {
  pickVoice()
  // Some browsers load the voice list later.
  synth.addEventListener?.('voiceschanged', pickVoice)
}

// The voice the app uses now (null: the browser picks one for en-US).
export function currentVoice() {
  if (canSpeak && !chosen) pickVoice()
  return chosen
}

// Reads `text` aloud. A new call stops the word that is playing.
// onEnd runs when the reading stops (finished, stopped or failed).
export function speak(text, onEnd) {
  if (!canSpeak || !text) return
  if (synth.speaking || synth.pending) synth.cancel()
  const utter = new window.SpeechSynthesisUtterance(text)
  const voice = currentVoice()
  if (voice) utter.voice = voice
  utter.lang = voice?.lang?.replace('_', '-') || LANG
  utter.rate = RATE
  if (onEnd) {
    utter.onend = onEnd
    utter.onerror = onEnd
  }
  synth.speak(utter)
}
