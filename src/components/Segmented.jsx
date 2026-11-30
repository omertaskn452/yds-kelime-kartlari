export default function Segmented({ options, value, onChange, label }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map(opt => (
        <button
          key={String(opt.value)}
          className={opt.value === value ? 'active' : ''}
          aria-pressed={opt.value === value}
          onClick={e => {
            e.currentTarget.blur()
            onChange(opt.value)
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
