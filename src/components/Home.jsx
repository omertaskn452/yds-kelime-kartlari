import { ArrowRight, Cards } from './Icons.jsx'

export default function Home({ collections, lastResults, onSelect }) {
  const totalWords = collections.reduce((sum, c) => sum + c.words.length, 0)

  return (
    <div className="page home">
      <header className="hero">
        <div className="brand-mark"><Cards size={26} /></div>
        <h1 className="hero-title">
          YDS <span className="grad">Kelime Kartları</span>
        </h1>
        <p className="hero-sub">Bir koleksiyon seç, kartlar hemen başlasın.</p>
      </header>

      {collections.length === 0 ? (
        <div className="empty">
          Henüz koleksiyon yok. <code>src/data/collections</code> klasörüne bir JSON dosyası ekle.
        </div>
      ) : (
        <div className="collection-grid">
          {collections.map((c, i) => {
            const last = lastResults[c.id]
            const empty = c.words.length === 0
            return (
              <button
                key={c.id}
                className="collection-card"
                style={{ '--i': i }}
                onClick={() => onSelect(c.id)}
                disabled={empty}
              >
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
                  {empty ? 'Kelime yok' : 'Başla'}
                  {!empty && <ArrowRight size={16} />}
                </span>
              </button>
            )
          })}
        </div>
      )}

      <footer className="home-foot">
        {collections.length} koleksiyon · {totalWords} kelime
      </footer>
    </div>
  )
}
