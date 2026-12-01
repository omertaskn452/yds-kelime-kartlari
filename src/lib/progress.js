// The last answer for each word, saved in this browser only (per device).
// Stored per collection as { [wordKey]: { last: 'ok' | 'err', at: time } }.
// A blank answer is saved as 'err', because it means "I don't know".
import { load, save } from './storage.js'

const storageKey = collectionId => `progress:${collectionId}`

// Same rule as sameWord in words.js.
export const wordKey = en => en.trim().toLowerCase()

export function loadProgress(collectionId) {
  const p = load(storageKey(collectionId), {})
  return p && typeof p === 'object' && !Array.isArray(p) ? p : {}
}

export function getWordProgress(collectionId, en) {
  return loadProgress(collectionId)[wordKey(en)] || null
}

// entry: { last, at } to save, or null to forget the word (used by undo).
export function setWordProgress(collectionId, en, entry) {
  const p = loadProgress(collectionId)
  if (entry) p[wordKey(en)] = entry
  else delete p[wordKey(en)]
  save(storageKey(collectionId), p)
}

export function recordAnswer(collectionId, en, answer) {
  setWordProgress(collectionId, en, { last: answer === 'ok' ? 'ok' : 'err', at: Date.now() })
}
