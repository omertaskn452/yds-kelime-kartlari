import { useMemo, useState } from 'react'
import TopBar, { ConnectBanner } from './TopBar.jsx'
import Segmented from './Segmented.jsx'
import WordForm from './WordForm.jsx'
import BulkAdd from './BulkAdd.jsx'
import { Pencil, Play, Trash } from './Icons.jsx'
import {
  addWords,
  deleteCollection,
  deleteWord,
  errorText,
  updateCollectionInfo,
  updateWord,
} from '../lib/github.js'
import { meaningsText } from '../lib/words.js'

const ADD_MODES = [
  { value: 'single', label: 'Tek kelime' },
  { value: 'bulk', label: 'Liste yapıştır' },
]

function addSummary({ added, merged, skipped, noChange }) {
  if (noChange) return { text: 'Değişiklik yok: bu kelimeler zaten koleksiyonda.', tone: 'info' }
  const parts = []
  if (added) parts.push(`${added} kelime eklendi`)
  if (merged) parts.push(`${merged} kelimeye yeni anlam eklendi`)
  if (skipped) parts.push(`${skipped} kelime zaten vardı`)
  return { text: `${parts.join(', ')}.`, tone: 'ok' }
}

function InfoForm({ collection, disabled, onSave, onCancel }) {
  const [name, setName] = useState(collection.name)
  const [description, setDescription] = useState(collection.description)

  return (
    <form
      className="word-form"
      onSubmit={e => {
        e.preventDefault()
        if (name.trim()) onSave({ name: name.trim(), description: description.trim() })
      }}
    >
      <label className="field">
        <span className="field-label">Koleksiyon adı</span>
        <input value={name} onChange={e => setName(e.target.value)} maxLength={60} />
      </label>
      <label className="field">
        <span className="field-label">Açıklama (isteğe bağlı)</span>
        <input value={description} onChange={e => setDescription(e.target.value)} maxLength={120} />
      </label>
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Vazgeç</button>
        <button type="submit" className="btn btn-primary" disabled={disabled || !name.trim()}>Kaydet</button>
      </div>
    </form>
  )
}

export default function Manage({
  collection,
  token,
  onBack,
  onStudy,
  onChanged,
  onDeleted,
  onOpenSettings,
  notify,
}) {
  const [busy, setBusy] = useState(false)
  const [mode, setMode] = useState('single')
  const [editing, setEditing] = useState(null) // en of the word being edited
  const [editInfo, setEditInfo] = useState(false)
  const [query, setQuery] = useState('')
  const locked = !token || busy
  const id = collection.id

  // Runs one GitHub change, updates the screen and shows the result.
  async function run(task, success) {
    setBusy(true)
    try {
      const result = await task()
      if (result?.collection) onChanged(result.collection)
      const msg = success(result)
      notify(msg.text ?? msg, msg.tone ?? 'ok')
      return true
    } catch (e) {
      notify(errorText(e), 'err')
      return false
    } finally {
      setBusy(false)
    }
  }

  const add = words => run(() => addWords(token, id, words), r => addSummary(r.info))

  async function saveWord(oldEn, word) {
    const ok = await run(() => updateWord(token, id, oldEn, word), () => 'Kelime güncellendi.')
    if (ok) setEditing(null)
    return ok
  }

  function removeWord(en) {
    if (!window.confirm(`"${en}" silinsin mi?`)) return
    run(() => deleteWord(token, id, en), () => 'Kelime silindi.')
  }

  async function saveInfo(info) {
    const ok = await run(() => updateCollectionInfo(token, id, info), () => 'Koleksiyon bilgisi güncellendi.')
    if (ok) setEditInfo(false)
  }

  async function removeCollection() {
    const n = collection.words.length
    const text = n
      ? `"${collection.name}" koleksiyonu ve içindeki ${n} kelime silinsin mi?`
      : `"${collection.name}" koleksiyonu silinsin mi?`
    if (!window.confirm(text)) return
    setBusy(true)
    try {
      await deleteCollection(token, id)
      notify('Koleksiyon silindi.')
      onDeleted()
    } catch (e) {
      notify(errorText(e), 'err')
      setBusy(false)
    }
  }

  // Newest words first, so a word you just added is on top.
  const shown = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    const list = [...collection.words].reverse()
    if (!q) return list
    return list.filter(w =>
      w.en.toLocaleLowerCase('tr').includes(q) ||
      w.tr.some(m => m.toLocaleLowerCase('tr').includes(q)),
    )
  }, [collection.words, query])

  return (
    <div className="page manage">
      <TopBar
        kicker="Koleksiyonu düzenle"
        title={collection.name}
        onBack={onBack}
        right={
          <button
            className="icon-btn icon-btn-accent"
            onClick={onStudy}
            disabled={collection.words.length === 0}
            aria-label="Çalışmaya başla"
            title="Çalışmaya başla"
          >
            <Play size={18} />
          </button>
        }
      />

      {!token && <ConnectBanner onOpenSettings={onOpenSettings} />}

      <section className="panel">
        <div className="panel-head">
          <h2>Kelime ekle</h2>
          <Segmented label="Ekleme şekli" options={ADD_MODES} value={mode} onChange={setMode} />
        </div>
        {mode === 'single'
          ? <WordForm submitLabel="Ekle" onSubmit={w => add([w])} disabled={locked} />
          : <BulkAdd onSubmit={add} disabled={locked} />}
        {busy && <p className="saving">GitHub'a kaydediliyor…</p>}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Kelimeler <span className="pill">{collection.words.length}</span></h2>
          {collection.words.length > 8 && (
            <input
              className="search"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Ara…"
              aria-label="Kelimelerde ara"
            />
          )}
        </div>

        {collection.words.length === 0 ? (
          <p className="muted">Bu koleksiyonda henüz kelime yok.</p>
        ) : shown.length === 0 ? (
          <p className="muted">Aramaya uyan kelime yok.</p>
        ) : (
          <ul className="word-list">
            {shown.map(w => (
              <li key={w.id} className={editing === w.en ? 'is-editing' : ''}>
                {editing === w.en ? (
                  <WordForm
                    initial={w}
                    submitLabel="Kaydet"
                    onSubmit={word => saveWord(w.en, word)}
                    onCancel={() => setEditing(null)}
                    disabled={locked}
                  />
                ) : (
                  <>
                    <div className="word-text">
                      <span className="wl-en">{w.en}</span>
                      <span className="wl-tr">{meaningsText(w.tr)}</span>
                    </div>
                    <div className="row-actions">
                      <button
                        className="icon-btn icon-btn-sm"
                        onClick={() => setEditing(w.en)}
                        disabled={locked}
                        aria-label={`${w.en}: düzenle`}
                        title="Düzenle"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        className="icon-btn icon-btn-sm icon-btn-danger"
                        onClick={() => removeWord(w.en)}
                        disabled={locked}
                        aria-label={`${w.en}: sil`}
                        title="Sil"
                      >
                        <Trash size={15} />
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Koleksiyon</h2>
        </div>
        {editInfo ? (
          <InfoForm
            collection={collection}
            disabled={locked}
            onSave={saveInfo}
            onCancel={() => setEditInfo(false)}
          />
        ) : (
          <div className="collection-actions">
            <button className="btn" onClick={() => setEditInfo(true)} disabled={locked}>
              <Pencil size={16} /> Adı ve açıklamayı değiştir
            </button>
            <button className="btn btn-danger" onClick={removeCollection} disabled={locked}>
              <Trash size={16} /> Koleksiyonu sil
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
