// Reads and writes the collection files in the GitHub repo through the
// GitHub REST API. The site has no server, so the browser talks to GitHub
// directly with a token that the user enters once per device.
import { REPO } from '../config.js'
import {
  byId,
  fromFileData,
  newCollectionId,
  normalizeCollection,
  toFileText,
} from './collections.js'
import { meaningCovered, sameWord } from './words.js'
import { load, remove, save } from './storage.js'

const TOKEN_KEY = 'githubToken'

export const getToken = () => load(TOKEN_KEY, '') || ''
export const saveToken = token => save(TOKEN_KEY, token)
export const clearToken = () => remove(TOKEN_KEY)

export class GitHubError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

// A message that is safe to show as it is.
export class UserError extends Error {}

export function errorText(e) {
  if (e instanceof UserError) return e.message
  if (!(e instanceof GitHubError)) return 'Beklenmeyen bir hata oldu. Sayfayı yenileyip tekrar dene.'
  switch (e.status) {
    case 0:
      return "GitHub'a ulaşılamadı. İnternet bağlantını kontrol et."
    case 401:
      return "Token geçersiz ya da süresi dolmuş. Ayarlar'dan yeni bir token gir."
    case 403:
    case 404:
      return 'Token bu depoya yazamıyor. Token ayarında "Contents: Read and write" izni olmalı.'
    case 409:
      return 'Dosya bu arada başka bir yerden değişti. Tekrar dene.'
    default:
      return `GitHub hatası (${e.status})${e.message ? `: ${e.message}` : ''}`
  }
}

// Dev server only: a token that starts with "mock" talks to the fake API in
// dev/mock-github.js, so the app can be tested without a real token.
function apiBase(token) {
  if (import.meta.env.DEV && token.startsWith('mock')) return '/__mock-github'
  return 'https://api.github.com'
}

async function request(token, method, path, body) {
  let res
  try {
    res = await fetch(apiBase(token) + path, {
      method,
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new GitHubError(0, 'network')
  }
  if (!res.ok) {
    let message = ''
    try {
      message = (await res.json()).message || ''
    } catch {
      // no JSON body
    }
    throw new GitHubError(res.status, message)
  }
  return res.status === 204 ? null : res.json()
}

// --- base64 for UTF-8 text (btoa/atob only handle Latin-1) ---
function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text)
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin)
}

function decodeBase64(b64) {
  const bin = atob(b64.replace(/\s/g, ''))
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))
}

const repoPath = `/repos/${REPO.owner}/${REPO.repo}`
const contentsPath = path => `${repoPath}/contents/${path}`
const filePath = id => `${REPO.dir}/${id}.json`

async function listFileIds(token) {
  const list = await request(token, 'GET', `${contentsPath(REPO.dir)}?ref=${REPO.branch}`)
  return list
    .filter(f => f.type === 'file' && f.name.endsWith('.json'))
    .map(f => f.name.replace(/\.json$/, ''))
}

async function getFile(token, id) {
  const f = await request(token, 'GET', `${contentsPath(filePath(id))}?ref=${REPO.branch}`)
  return { sha: f.sha, data: fromFileData(JSON.parse(decodeBase64(f.content))) }
}

function putFile(token, id, data, sha, message) {
  return request(token, 'PUT', contentsPath(filePath(id)), {
    message,
    content: encodeBase64(toFileText(data)),
    branch: REPO.branch,
    ...(sha ? { sha } : {}),
  })
}

// Read the file, change it, write it back. If the file changed on GitHub in
// the meantime (409), read it again and repeat the change.
async function changeCollection(token, id, change) {
  for (let attempt = 0; ; attempt++) {
    const { sha, data } = await getFile(token, id)
    const info = change(data)
    if (info.noChange) return { collection: normalizeCollection(id, data), info }
    try {
      await putFile(token, id, data, sha, info.message)
      return { collection: normalizeCollection(id, data), info }
    } catch (e) {
      if (e instanceof GitHubError && e.status === 409 && attempt < 2) continue
      throw e
    }
  }
}

// ---------------- public API ----------------

export async function verifyToken(token) {
  const user = await request(token, 'GET', '/user')
  await request(token, 'GET', repoPath)
  return user.login
}

export async function loadCollections(token) {
  const ids = await listFileIds(token)
  const list = await Promise.all(
    ids.map(async id => {
      try {
        const { data } = await getFile(token, id)
        return normalizeCollection(id, data)
      } catch (e) {
        if (e instanceof SyntaxError) return null // broken JSON: skip that file
        throw e
      }
    }),
  )
  return list.filter(Boolean).sort(byId)
}

// New words are added at the end. A word that is already in the collection
// gets only its new meanings; if it has none, it is skipped.
export function addWords(token, id, incoming) {
  return changeCollection(token, id, data => {
    let added = 0
    let merged = 0
    let skipped = 0
    for (const w of incoming) {
      const existing = data.words.find(x => sameWord(x.en, w.en))
      if (!existing) {
        data.words.push({ en: w.en, tr: [...w.tr] })
        added++
        continue
      }
      const fresh = w.tr.filter(m => !meaningCovered(m, existing.tr))
      if (fresh.length) {
        existing.tr.push(...fresh)
        merged++
      } else {
        skipped++
      }
    }
    const changed = added + merged
    const message = incoming.length === 1
      ? `Add "${incoming[0].en}" to ${data.name}`
      : `Add ${changed} words to ${data.name}`
    return { added, merged, skipped, noChange: changed === 0, message }
  })
}

export function updateWord(token, id, oldEn, word) {
  return changeCollection(token, id, data => {
    const i = data.words.findIndex(x => sameWord(x.en, oldEn))
    if (i < 0) throw new UserError('Bu kelime artık koleksiyonda yok. Listeyi yenile.')
    const clash = data.words.findIndex(x => sameWord(x.en, word.en))
    if (clash >= 0 && clash !== i) throw new UserError(`"${word.en}" bu koleksiyonda zaten var.`)
    data.words[i] = { en: word.en, tr: [...word.tr] }
    return { message: `Edit "${word.en}" in ${data.name}` }
  })
}

export function deleteWord(token, id, en) {
  return changeCollection(token, id, data => {
    const i = data.words.findIndex(x => sameWord(x.en, en))
    if (i < 0) return { noChange: true }
    data.words.splice(i, 1)
    return { message: `Remove "${en}" from ${data.name}` }
  })
}

export function updateCollectionInfo(token, id, { name, description }) {
  return changeCollection(token, id, data => {
    data.name = name
    data.description = description
    return { message: `Rename collection to ${name}` }
  })
}

export async function createCollection(token, existingIds, { name, description }) {
  const data = { name, description, words: [] }
  let id = newCollectionId(existingIds, name)
  try {
    await putFile(token, id, data, null, `Add collection ${name}`)
  } catch (e) {
    // 422: a file with this name already exists (made on another device).
    if (!(e instanceof GitHubError) || e.status !== 422) throw e
    id = newCollectionId(await listFileIds(token), name)
    await putFile(token, id, data, null, `Add collection ${name}`)
  }
  return normalizeCollection(id, data)
}

export async function deleteCollection(token, id) {
  const { sha, data } = await getFile(token, id)
  await request(token, 'DELETE', contentsPath(filePath(id)), {
    message: `Delete collection ${data.name}`,
    sha,
    branch: REPO.branch,
  })
}
