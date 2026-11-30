import { useState } from 'react'
import TopBar, { ConnectBanner } from './TopBar.jsx'
import { createCollection, errorText } from '../lib/github.js'

export default function NewCollection({ token, existingIds, onBack, onCreated, onOpenSettings, notify }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const n = name.trim()
    if (!n || !token || busy) return
    setBusy(true)
    try {
      const col = await createCollection(token, existingIds, { name: n, description: description.trim() })
      notify('Koleksiyon oluşturuldu. Şimdi kelime ekleyebilirsin.')
      onCreated(col)
    } catch (err) {
      notify(errorText(err), 'err')
      setBusy(false)
    }
  }

  return (
    <div className="page manage">
      <TopBar kicker="Yeni" title="Koleksiyon oluştur" onBack={onBack} />

      {!token && <ConnectBanner onOpenSettings={onOpenSettings} />}

      <section className="panel">
        <form className="word-form" onSubmit={submit}>
          <label className="field">
            <span className="field-label">Koleksiyon adı</span>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="ör. Deneme 3 — Kelimeler"
              maxLength={60}
              autoFocus
            />
          </label>
          <label className="field">
            <span className="field-label">Açıklama (isteğe bağlı)</span>
            <input
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="ör. 2025 YDS/1 okuma parçalarından"
              maxLength={120}
            />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={!token || busy || !name.trim()}>
              {busy ? 'Oluşturuluyor…' : 'Oluştur'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
