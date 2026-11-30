import { useEffect, useRef, useState } from 'react'
import { Cross, Plus } from './Icons.jsx'
import { splitMeanings } from '../lib/words.js'

// One word with one or more meanings. Each meaning has its own box;
// commas inside a box are fine (same meaning), a ";" also starts a new meaning.
export default function WordForm({ initial, submitLabel, onSubmit, onCancel, disabled }) {
  const [en, setEn] = useState(initial?.en ?? '')
  const [meanings, setMeanings] = useState(initial?.tr?.length ? initial.tr : [''])
  const [focusIndex, setFocusIndex] = useState(null)
  const enRef = useRef(null)
  const meaningRefs = useRef([])

  useEffect(() => {
    if (focusIndex != null) {
      meaningRefs.current[focusIndex]?.focus()
      setFocusIndex(null)
    }
  }, [focusIndex])

  const word = { en: en.trim(), tr: splitMeanings(meanings) }
  const valid = word.en.length > 0 && word.tr.length > 0

  function setMeaning(i, value) {
    setMeanings(list => list.map((m, j) => (j === i ? value : m)))
  }

  function addMeaning() {
    setMeanings(list => [...list, ''])
    setFocusIndex(meanings.length)
  }

  function removeMeaning(i) {
    setMeanings(list => list.filter((_, j) => j !== i))
  }

  async function submit(e) {
    e.preventDefault()
    if (!valid || disabled) return
    const ok = await onSubmit(word)
    if (ok && !initial) {
      setEn('')
      setMeanings([''])
      enRef.current?.focus()
    }
  }

  return (
    <form className="word-form" onSubmit={submit}>
      <label className="field">
        <span className="field-label">İngilizce</span>
        <input
          ref={enRef}
          value={en}
          onChange={e => setEn(e.target.value)}
          placeholder="ör. yield"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="next"
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault()
              meaningRefs.current[0]?.focus()
            }
          }}
        />
      </label>

      <div className="field">
        <span className="field-label">Türkçe anlamlar</span>
        {meanings.map((m, i) => (
          <div className="meaning-row" key={i}>
            <span className="meaning-num">{i + 1}</span>
            <input
              ref={el => (meaningRefs.current[i] = el)}
              value={m}
              onChange={e => setMeaning(i, e.target.value)}
              placeholder={i === 0 ? 'ör. (ürün, sonuç) vermek' : 'ör. boyun eğmek'}
              autoComplete="off"
              enterKeyHint="done"
              aria-label={`${i + 1}. anlam`}
            />
            {meanings.length > 1 && (
              <button
                type="button"
                className="icon-btn icon-btn-sm"
                onClick={() => removeMeaning(i)}
                aria-label={`${i + 1}. anlamı sil`}
              >
                <Cross size={15} />
              </button>
            )}
          </div>
        ))}
        <button type="button" className="link-btn" onClick={addMeaning}>
          <Plus size={16} /> Başka anlam ekle
        </button>
        <p className="hint">
          Aynı anlamdaki kelimeleri virgülle yaz: <em>terk etmek, vazgeçmek</em>.
          Farklı bir anlam için yeni kutu aç.
        </p>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Vazgeç</button>
        )}
        <button type="submit" className="btn btn-primary" disabled={!valid || disabled}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
