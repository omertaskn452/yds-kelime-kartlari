import { splitMeanings } from './words.js'

// Every JSON file in src/data/collections is one collection.
// The file name (without .json) is the collection id; files sort by name,
// so a "01-", "02-" prefix sets the order on the home screen.
const files = import.meta.glob('../data/collections/*.json', { eager: true })

export function idFromPath(path) {
  return path.split('/').pop().replace(/\.json$/, '')
}

export const byId = (a, b) => a.id.localeCompare(b.id)

// File data → { name, description, words: [{ en, tr: [] }] }.
// `tr` may be a string ("a; b") or a list in the file.
export function fromFileData(data) {
  const words = (Array.isArray(data?.words) ? data.words : [])
    .filter(w => w && typeof w.en === 'string')
    .map(w => ({ en: w.en.trim(), tr: splitMeanings(w.tr) }))
    .filter(w => w.en && w.tr.length > 0)

  return {
    name: String(data?.name ?? '').trim(),
    description: String(data?.description ?? '').trim(),
    words,
  }
}

export function normalizeCollection(id, data) {
  const base = fromFileData(data)
  return {
    id,
    name: base.name || id,
    description: base.description,
    words: base.words.map((w, i) => ({ id: `${id}:${i}`, ...w })),
  }
}

// One word per line keeps the files easy to read and to diff.
// A word with one meaning keeps "tr" as a plain string.
export function toFileText({ name, description, words }) {
  const lines = words.map(w => {
    const tr = w.tr.length === 1
      ? JSON.stringify(w.tr[0])
      : `[${w.tr.map(m => JSON.stringify(m)).join(', ')}]`
    return `    { "en": ${JSON.stringify(w.en)}, "tr": ${tr} }`
  })
  const list = lines.length ? `[\n${lines.join(',\n')}\n  ]` : '[]'
  return `{\n  "name": ${JSON.stringify(name)},\n  "description": ${JSON.stringify(description || '')},\n  "words": ${list}\n}\n`
}

const TR_ASCII = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }

export function slugify(name) {
  const slug = name
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, c => TR_ASCII[c])
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/, '')
  return slug || 'koleksiyon'
}

// "05-yeni-kelimeler": the number is one more than the highest one in use.
export function newCollectionId(existingIds, name) {
  const max = existingIds.reduce((m, id) => {
    const match = /^(\d+)-/.exec(id)
    return match ? Math.max(m, Number(match[1])) : m
  }, 0)
  return `${String(max + 1).padStart(2, '0')}-${slugify(name)}`
}

export const bundledCollections = Object.entries(files)
  .map(([path, mod]) => normalizeCollection(idFromPath(path), mod.default ?? mod))
  .sort(byId)
