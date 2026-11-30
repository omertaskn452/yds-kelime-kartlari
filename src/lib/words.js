// Word helpers shared by the loader, the forms and the GitHub writer.
//
// A word is { en: string, tr: string[] }. Every item of `tr` is one meaning.
// Inside one meaning, commas separate words that mean the same thing:
//   yield → ["(ürün, sonuç) vermek", "boyun eğmek"]

const lowerTr = s => s.toLocaleLowerCase('tr')

export function sameWord(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase()
}

export function sameMeaning(a, b) {
  return lowerTr(a.trim()) === lowerTr(b.trim())
}

// Accepts a string ("a; b") or a list (["a", "b; c"]) and returns a clean
// list of meanings. A semicolon always starts a new meaning.
export function splitMeanings(value) {
  const list = Array.isArray(value) ? value : [value]
  const out = []
  for (const item of list) {
    for (const part of String(item ?? '').split(';')) {
      const m = part.trim().replace(/\s+/g, ' ')
      if (m && !out.some(x => sameMeaning(x, m))) out.push(m)
    }
  }
  return out
}

const parts = meaning => meaning.split(',').map(p => lowerTr(p.trim())).filter(Boolean)

// True when every comma part of `meaning` is already in `meanings`:
// "açıklamak" is covered by "açıklamak, izah etmek".
export function meaningCovered(meaning, meanings) {
  const known = new Set(meanings.flatMap(parts))
  return parts(meaning).every(p => known.has(p))
}

export function meaningsText(tr) {
  return tr.join('; ')
}

// "1. ", "2) ", "- ", "* ", "• " at the start of a line (lists from a chat).
const LIST_MARKER = /^(?:[-*•]|\d+[.)])\s+/

// Reads one word per line: "english = türkçe 1; türkçe 2".
// A tab also works as the separator, so two columns copied from Excel work.
// Empty lines and lines that start with # are skipped.
export function parseLines(text) {
  const words = []
  const errors = []
  String(text ?? '')
    .split(/\r?\n/)
    .forEach((raw, i) => {
      const line = raw.trim().replace(LIST_MARKER, '')
      if (!line || line.startsWith('#')) return

      let sep = line.indexOf('\t')
      if (sep < 0) sep = line.indexOf('=')
      const en = sep < 0 ? '' : line.slice(0, sep).trim()
      const tr = sep < 0 ? [] : splitMeanings(line.slice(sep + 1))

      if (!en || tr.length === 0) errors.push({ line: i + 1, text: raw.trim() })
      else words.push({ en, tr })
    })
  return { words, errors }
}
