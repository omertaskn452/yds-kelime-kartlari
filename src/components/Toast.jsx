import { useEffect } from 'react'

export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onDone, toast.tone === 'err' ? 7000 : 3200)
    return () => clearTimeout(t)
  }, [toast, onDone])

  if (!toast) return null
  return (
    <div
      key={toast.key}
      className={`toast toast-${toast.tone}`}
      role={toast.tone === 'err' ? 'alert' : 'status'}
      onClick={onDone}
    >
      {toast.text}
    </div>
  )
}
