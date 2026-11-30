import { useEffect, useState } from 'react'
import TopBar from './TopBar.jsx'
import { REPO } from '../config.js'
import { clearToken, errorText, saveToken, verifyToken } from '../lib/github.js'

const NEW_TOKEN_URL = 'https://github.com/settings/personal-access-tokens/new'

export default function Settings({ token, onTokenChange, onBack, notify }) {
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [account, setAccount] = useState({ state: token ? 'checking' : 'none' })

  useEffect(() => {
    if (!token) {
      setAccount({ state: 'none' })
      return
    }
    let alive = true
    setAccount({ state: 'checking' })
    verifyToken(token)
      .then(login => alive && setAccount({ state: 'ok', login }))
      .catch(e => alive && setAccount({ state: 'error', message: errorText(e) }))
    return () => {
      alive = false
    }
  }, [token])

  async function connect(e) {
    e.preventDefault()
    const t = value.trim()
    if (!t || busy) return
    setBusy(true)
    try {
      const login = await verifyToken(t)
      saveToken(t)
      onTokenChange(t)
      setValue('')
      notify(`GitHub'a bağlandı: ${login}`)
    } catch (err) {
      notify(errorText(err), 'err')
    } finally {
      setBusy(false)
    }
  }

  function disconnect() {
    if (!window.confirm('Bu cihazdaki GitHub bağlantısı kaldırılsın mı?')) return
    clearToken()
    onTokenChange('')
    notify('Bağlantı kaldırıldı.')
  }

  return (
    <div className="page manage">
      <TopBar kicker="Ayarlar" title="GitHub bağlantısı" onBack={onBack} />

      <section className="panel">
        <div className="panel-head">
          <h2>Durum</h2>
        </div>
        {account.state === 'none' && (
          <p className="muted">
            Bu cihaz bağlı değil. Kartlarla çalışabilirsin, ama kelime ve koleksiyon eklemek için
            bağlantı gerekli.
          </p>
        )}
        {account.state === 'checking' && <p className="muted">Kontrol ediliyor…</p>}
        {account.state === 'ok' && (
          <p className="status-ok">
            Bağlı hesap: <strong>{account.login}</strong>
          </p>
        )}
        {account.state === 'error' && <p className="status-err">{account.message}</p>}

        {token ? (
          <div className="form-actions">
            <button className="btn btn-danger" onClick={disconnect}>Bağlantıyı kaldır</button>
          </div>
        ) : (
          <form className="word-form" onSubmit={connect}>
            <label className="field">
              <span className="field-label">GitHub token</span>
              <input
                type="password"
                value={value}
                onChange={e => setValue(e.target.value)}
                placeholder="github_pat_…"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={busy || !value.trim()}>
                {busy ? 'Kontrol ediliyor…' : 'Bağlan'}
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Token nasıl alınır?</h2>
        </div>
        <ol className="steps">
          <li>
            <a href={NEW_TOKEN_URL} target="_blank" rel="noreferrer">Yeni token sayfasını</a> aç
            (GitHub → Settings → Developer settings → Fine-grained tokens).
          </li>
          <li><strong>Token name</strong>: ör. <code>yds-kartlar-telefon</code>. <strong>Expiration</strong>: istediğin süre.</li>
          <li>
            <strong>Repository access</strong>: <em>Only select repositories</em> →{' '}
            <code>{REPO.repo}</code>.
          </li>
          <li>
            <strong>Permissions</strong> → <strong>Contents</strong>: <em>Read and write</em>.
          </li>
          <li><strong>Generate token</strong>'a bas, token'ı kopyala ve yukarıya yapıştır.</li>
        </ol>
        <p className="hint">
          Token sadece bu cihazın tarayıcısında saklanır. Bu token yalnızca{' '}
          <code>{REPO.repo}</code> deposundaki dosyaları değiştirebilir. Her cihazda bir kere
          girmen yeterli. Süresi dolunca yenisini oluşturup buraya girersin.
        </p>
      </section>
    </div>
  )
}
