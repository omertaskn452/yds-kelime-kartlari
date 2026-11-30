import { ArrowRight, Cards, Gear, Pencil, Plus, Refresh } from './Icons.jsx'

function SyncStatus({ sync, onRefresh, onSettings }) {
  if (sync.state === 'loading') return <span className="sync">GitHub'dan yükleniyor…</span>
  if (sync.state === 'ok') {
    return (
      <span className="sync sync-ok">
        GitHub ile güncel
        <button className="link-btn small" onClick={onRefresh} title="Yenile" aria-label="Yenile">
          <Refresh size={14} />
        </button>
      </span>
    )
  }
  if (sync.state === 'error') {
    return (
      <span className="sync sync-err">
        {sync.message}
        <button className="link-btn small" onClick={onRefresh}>Tekrar dene</button>
      </span>
    )
  }
  return (
    <span className="sync">
      Kelime eklemek için
      <button className="link-btn small" onClick={onSettings}>GitHub'a bağlan</button>
    </span>
  )
}

export default function Home({ collections, lastResults, sync, onRefresh, onStudy, onManage, onNew, onSettings }) {
  const totalWords = collections.reduce((sum, c) => sum + c.words.length, 0)

  return (
    <div className="page home">
      <div className="home-tools">
        <button className="icon-btn" onClick={onSettings} aria-label="Ayarlar" title="Ayarlar">
          <Gear />
        </button>
      </div>

      <header className="hero">
        <div className="brand-mark"><Cards size={26} /></div>
        <h1 className="hero-title">
          YDS <span className="grad">Kelime Kartları</span>
        </h1>
        <p className="hero-sub">Bir koleksiyon seç, kartlar hemen başlasın.</p>
      </header>

      <div className="collection-grid">
        {collections.map((c, i) => {
          const last = lastResults[c.id]
          const empty = c.words.length === 0
          return (
            <div key={c.id} className="collection-card" style={{ '--i': i }}>
              <button
                className="cc-main"
                onClick={() => (empty ? onManage(c.id) : onStudy(c.id))}
                aria-label={empty ? `${c.name}: kelime ekle` : `${c.name}: çalışmaya başla`}
              />
              <div className="cc-top">
                <span className="pill">{c.words.length} kelime</span>
                {last && (
                  <span className="pill pill-soft" title="Son tur sonucu">
                    Son tur: {last.correct}/{last.total}
                  </span>
                )}
              </div>
              <h2 className="cc-name">{c.name}</h2>
              {c.description && <p className="cc-desc">{c.description}</p>}
              <span className="cc-go">
                {empty ? 'Kelime ekle' : 'Başla'}
                <ArrowRight size={16} />
              </span>
              <button
                className="icon-btn cc-edit"
                onClick={() => onManage(c.id)}
                aria-label={`${c.name}: düzenle`}
                title="Düzenle"
              >
                <Pencil size={17} />
              </button>
            </div>
          )
        })}

        <button className="collection-card new-card" onClick={onNew} style={{ '--i': collections.length }}>
          <span className="new-icon"><Plus size={22} /></span>
          <span className="new-title">Yeni koleksiyon</span>
        </button>
      </div>

      <footer className="home-foot">
        <span>{collections.length} koleksiyon · {totalWords} kelime</span>
        <SyncStatus sync={sync} onRefresh={onRefresh} onSettings={onSettings} />
      </footer>
    </div>
  )
}
