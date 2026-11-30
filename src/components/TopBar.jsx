import { ArrowLeft } from './Icons.jsx'

export default function TopBar({ kicker, title, onBack, right = null }) {
  return (
    <header className="topbar">
      <button className="icon-btn" onClick={onBack} aria-label="Geri" title="Geri">
        <ArrowLeft />
      </button>
      <div className="topbar-title">
        <span className="topbar-kicker">{kicker}</span>
        <h1>{title}</h1>
      </div>
      {right || <span />}
    </header>
  )
}

export function ConnectBanner({ onOpenSettings }) {
  return (
    <div className="banner">
      <span>Değişiklikleri kaydetmek için bu cihazı bir kere GitHub'a bağlaman gerekiyor.</span>
      <button className="btn btn-primary" onClick={onOpenSettings}>Bağlantıyı kur</button>
    </div>
  )
}
