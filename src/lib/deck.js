import { wordKey } from './progress.js'

// How a round with a number of cards is built. "Tümü" does not use it.
// - unseen: share of cards from words never answered on this device.
// - wrongOfSeen: of the other cards (already seen words), the share that
//   comes from words whose last answer was wrong or blank. The rest comes
//   from words whose last answer was right.
export const MIX = { unseen: 0.7, wrongOfSeen: 0.65 }

// When a group has too few words, the empty places are filled from the
// groups in this order.
const FILL_ORDER = ['wrong', 'unseen', 'known']

// Fisher–Yates shuffle on a copy.
export function shuffle(list) {
  const a = list.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// How many cards each group gets in a round of `count` cards.
export function mixTargets(count, mix = MIX) {
  const unseen = Math.round(count * mix.unseen)
  const seen = count - unseen
  const wrong = Math.round(seen * mix.wrongOfSeen)
  return { unseen, wrong, known: seen - wrong }
}

// Puts each word in one group by its saved progress.
export function groupWords(words, progress) {
  const groups = { unseen: [], wrong: [], known: [] }
  for (const w of words) {
    const p = progress[wordKey(w.en)]
    if (!p) groups.unseen.push(w)
    else if (p.last === 'ok') groups.known.push(w)
    else groups.wrong.push(w)
  }
  return groups
}

// count is a number or 'all'. progress is { [wordKey]: { last, at } }.
// Unseen words are picked at random. Wrong and known words are picked
// oldest first (the word not seen for the longest time), so a word does not
// come back in the very next round when the group has other words.
export function buildDeck(words, count, progress = {}, mix = MIX) {
  if (count === 'all' || count >= words.length) return shuffle(words)

  const at = w => progress[wordKey(w.en)].at
  const oldestFirst = list => shuffle(list).sort((a, b) => at(a) - at(b))
  const groups = groupWords(words, progress)
  const pools = {
    unseen: shuffle(groups.unseen),
    wrong: oldestFirst(groups.wrong),
    known: oldestFirst(groups.known),
  }

  const deck = pools.unseen.splice(0, mixTargets(count, mix).unseen)
  // The other places are for seen words. When there are too few unseen
  // words, the seen words also get their places, with the same wrong/known
  // ratio. So after all words are seen, a round is about 65% wrong words.
  const seen = count - deck.length
  const wrong = Math.round(seen * mix.wrongOfSeen)
  deck.push(...pools.wrong.splice(0, wrong), ...pools.known.splice(0, seen - wrong))
  for (const g of FILL_ORDER) {
    if (deck.length >= count) break
    deck.push(...pools[g].splice(0, count - deck.length))
  }
  return shuffle(deck)
}
