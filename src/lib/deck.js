// Fisher–Yates shuffle on a copy.
export function shuffle(list) {
  const a = list.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// count is a number or 'all'.
export function buildDeck(words, count) {
  const shuffled = shuffle(words)
  if (count === 'all') return shuffled
  return shuffled.slice(0, count)
}
