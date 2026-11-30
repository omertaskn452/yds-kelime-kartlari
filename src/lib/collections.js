// Every JSON file in src/data/collections is one collection.
// The file name (without .json) is the collection id; files sort by name,
// so a "01-", "02-" prefix sets the order on the home screen.
const files = import.meta.glob('../data/collections/*.json', { eager: true })

function toCollection(path, mod) {
  const data = mod.default ?? mod
  const id = path.split('/').pop().replace(/\.json$/, '')
  const words = (data.words ?? [])
    .filter(w => w && typeof w.en === 'string' && typeof w.tr === 'string')
    .map((w, i) => ({ id: `${id}:${i}`, en: w.en.trim(), tr: w.tr.trim() }))
    .filter(w => w.en && w.tr)

  return {
    id,
    name: data.name || id,
    description: data.description || '',
    words,
  }
}

export const collections = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => toCollection(path, mod))

export function findCollection(id) {
  return collections.find(c => c.id === id) || null
}
