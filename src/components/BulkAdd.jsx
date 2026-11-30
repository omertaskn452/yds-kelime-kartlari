import { useMemo, useState } from 'react'
import { parseLines } from '../lib/words.js'

const EXAMPLE = 'abandon = terk etmek, vazgeçmek\nyield = (ürün, sonuç) vermek; boyun eğmek'

export default function BulkAdd({ onSubmit, disabled }) {
  const [text, setText] = useState('')
  const { words, errors } = useMemo(() => parseLines(text), [text])

  async function submit() {
    if (!words.length || disabled) return
    const ok = await onSubmit(words)
    if (ok) setText('')
  }

  return (
    <div className="bulk">
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={EXAMPLE}
        rows={8}
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        aria-label="Kelime listesi"
      />
      <p className="hint">
        Her satıra bir kelime: <code>İngilizce = Türkçe</code>. Farklı anlamları <code>;</code> ile,
        aynı anlamdaki kelimeleri <code>,</code> ile ayır. Excel'den iki sütun kopyalayıp da
        yapıştırabilirsin.
      </p>

      {text.trim() && (
        <p className={`bulk-status${errors.length ? ' has-errors' : ''}`}>
          {words.length} kelime okundu
          {errors.length > 0 && `, ${errors.length} satır okunamadı`}
        </p>
      )}
      {errors.length > 0 && (
        <ul className="bulk-errors">
          {errors.slice(0, 5).map(e => (
            <li key={e.line}>
              <strong>Satır {e.line}:</strong> {e.text}
            </li>
          ))}
          {errors.length > 5 && <li>… ve {errors.length - 5} satır daha</li>}
        </ul>
      )}

      <div className="form-actions">
        <button className="btn btn-primary" onClick={submit} disabled={disabled || !words.length}>
          {words.length ? `${words.length} kelimeyi ekle` : 'Ekle'}
        </button>
      </div>
    </div>
  )
}
