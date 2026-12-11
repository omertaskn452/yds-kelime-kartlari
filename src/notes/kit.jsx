// Building blocks for the "Notlarım" pages. They copy the look of the
// handwritten notes: colored pens, braces that group a list with its
// meaning, a sparkle mark for "dikkat" notes and wavy blue dividers.

// A right curly brace that stretches to the height of its row. The SVG
// sits inside a box with absolute position, so it never makes the row taller.
export function Brace({ color = 'pink' }) {
  return (
    <span className={`n-brace c-${color}`} aria-hidden="true">
      <svg viewBox="0 0 12 100" preserveAspectRatio="none">
        <path
          d="M2 2 C7 2 7 7 7 15 L7 40 C7 46 8.5 49 11 50 C8.5 51 7 54 7 60 L7 85 C7 93 7 98 2 98"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  )
}

// The four-pointed sparkle the notes use for "dikkat" (a star on paper).
// size: normal, small (next to a word) or mark (small, raised, light red).
export function Spark({ color = 'pink', size = 'normal' }) {
  return (
    <svg className={`n-spark ${size} c-${color}`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2c.9 5.3 4.7 9.1 10 10-5.3.9-9.1 4.7-10 10-.9-5.3-4.7-9.1-10-10 5.3-.9 9.1-4.7 10-10Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// The mark before a list item: a colored dot, or an orange dash when
// kind is "dash".
function Bullet({ kind }) {
  if (kind === 'dash') return <span className="n-bullet-dash c-orange" aria-hidden="true">–</span>
  return <span className={`n-dot ${kind}`} aria-hidden="true" />
}

// A key term that an explanation follows, like "Should" or "Used to":
// orange and bold.
export function K({ children }) {
  return <b className="n-key">{children}</b>
}

// Text with a colored pen underline. nowrap: keep it on one line, for short
// suffixes like "-mış olabilir" that should not break after the dash.
export function U({ c = 'pink', nowrap = false, children }) {
  return <span className={`n-u u-${c}${nowrap ? ' n-nw' : ''}`}>{children}</span>
}

// The big title of a notes page, with a star on both sides.
// id and color are for a second big title further down a page.
export function PageTitle({ id, color = 'navy', children }) {
  return (
    <h2 id={id} className={`n-page-title t-${color}`}>
      <span className="n-star" aria-hidden="true">✱</span>
      {children}
      <span className="n-star" aria-hidden="true">✱</span>
    </h2>
  )
}

// A topic heading, purple and underlined, like "Zıtlık Bağlaçları".
export function Section({ id, title, children }) {
  return (
    <section id={id} className="n-section">
      <h3 className="n-title">{title}</h3>
      {children}
    </section>
  )
}

// A tense heading: dot, underlined name and the formula. Red by default;
// purple for the perfect modals.
export function Tense({ id, title, formula, color = 'red', children }) {
  return (
    <section id={id} className="n-section">
      <h3 className={`n-tense t-${color}`}>
        <span className={`n-dot ${color}`} aria-hidden="true" />
        <span className="n-tense-name">{title}</span>
        {formula && <span className="n-formula">{formula}</span>}
      </h3>
      {children}
    </section>
  )
}

// A small heading inside a topic, like "Ne ile kullanılır?".
export function SubTitle({ id, both = false, children }) {
  return (
    <h4 id={id} className="n-sub">
      <Spark color="pink" />
      {children}
      {both && <Spark color="pink" />}
    </h4>
  )
}

// A list of English words, a brace, then the Turkish meanings.
// marker: what stands before each word: dash, arrow, dot or spark.
// dot: the color of the dot marker.
// aside: a small extra note under the meanings.
export function Group({ items, meanings, marker = 'dash', dot = 'green', brace = 'pink', aside = null, small = false }) {
  return (
    <div className={`n-group${small ? ' small' : ''}`}>
      <ul className={`n-items m-${marker}`}>
        {items.map((item, i) => (
          <li key={i}>
            {marker === 'spark' && <Spark color="orange" size="small" />}
            {marker === 'dot' && <Bullet kind={dot} />}
            {marker === 'arrow' && <span className="n-arrow c-blue" aria-hidden="true">→</span>}
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Brace color={brace} />
      <div className="n-means">
        {meanings.map((m, i) => (
          <span key={i} className="n-mean">{m}</span>
        ))}
        {aside}
      </div>
    </div>
  )
}

// A short extra note next to a group, like "inasmuch as".
export function Aside({ color = 'orange', children }) {
  return (
    <span className={`n-aside c-${color}`}>
      <Spark color={color} size="small" />
      {children}
    </span>
  )
}

// A "dikkat" note with the sparkle mark.
export function Note({ color = 'pink', children }) {
  return (
    <p className="n-note">
      <Spark color={color} />
      <span>{children}</span>
    </p>
  )
}

// A note with the green star, like "Whereas: oysa, halbuki".
export function Star({ children }) {
  return (
    <p className="n-note">
      <span className="n-star-note" aria-hidden="true">✱</span>
      <span>{children}</span>
    </p>
  )
}

// A line that starts with an arrow (blue by default). symbol: → or ⇒.
export function Arrow({ color = 'blue', symbol = '→', children }) {
  return (
    <p className="n-line">
      <span className={`n-arrow c-${color}`} aria-hidden="true">{symbol}</span>
      <span>{children}</span>
    </p>
  )
}

// A line that starts with an orange dash, like "– Pişmanlık belirtir".
export function Dash({ children }) {
  return (
    <p className="n-line">
      <span className="n-arrow c-orange" aria-hidden="true">–</span>
      <span>{children}</span>
    </p>
  )
}

// An example sentence with a green star and its Turkish meaning under it,
// like "✱ The roads are wet ... ↳ Yollar ıslak ...".
export function Sent({ en, tr }) {
  return (
    <div className="n-sent">
      <p className="n-sent-en">
        <span className="c-green" aria-hidden="true">✱</span>
        <span>{en}</span>
      </p>
      {tr && (
        <p className="n-sent-tr">
          <span className="c-blue" aria-hidden="true">↳</span>
          <span>{tr}</span>
        </p>
      )}
    </div>
  )
}

// A horizontal brace under one or more words, with a short label below,
// like "must ⏟ present".
export function Under({ items, label, dot = 'orange' }) {
  return (
    <div className="n-under">
      <ul className="n-under-items">
        {items.map((s, i) => (
          <li key={i}>
            <Bullet kind={dot} />
            {s}
          </li>
        ))}
      </ul>
      <svg className="n-under-brace c-blue" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 2 C2 7 6 8 14 8 L42 8 C47 8 49 10 50 13 C51 10 53 8 58 8 L86 8 C94 8 98 7 98 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="n-under-label">{label}</span>
    </div>
  )
}

// "ex:" example sentence, with its Turkish meaning if there is one.
export function Ex({ en, tr }) {
  return (
    <div className="n-ex">
      <p>
        <span className="n-ex-label">ex:</span> {en}
      </p>
      {tr && (
        <p className="n-ex-tr">
          <span className="c-blue" aria-hidden="true">⇒</span> {tr}
        </p>
      )}
    </div>
  )
}

// Example sentences written as "- ..." lines.
export function Examples({ items }) {
  return (
    <ul className="n-examples">
      {items.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  )
}

// Words with colored dots (or orange dashes: color "dash"), in columns.
export function Dots({ items, color = 'green' }) {
  return (
    <ul className="n-dots">
      {items.map((s, i) => (
        <li key={i}>
          <Bullet kind={color} />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  )
}

// Sentences with colored dots in front, one per line.
export function DotLines({ items, color = 'orange' }) {
  return (
    <ul className="n-dot-lines">
      {items.map((s, i) => (
        <li key={i}>
          <span className={`n-dot ${color}`} aria-hidden="true" />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  )
}

// The small mark the notes put next to important words: light red, a bit
// smaller and a little above the line, like on paper.
export function Mark() {
  return <Spark color="red-light" size="mark" />
}

// The wavy blue line between parts of a topic.
export function Wave() {
  return (
    <svg className="n-wave" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M2 7 C 20 2, 40 10, 60 6 S 100 3, 130 7 S 180 9, 210 6 S 260 3, 290 7 S 350 8, 398 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

// Rows like "By the time + V0  –  will have V3".
export function Pattern({ rows }) {
  return (
    <div className="n-pattern">
      {rows.map(([left, right], i) => (
        <div key={i} className="n-pat-row">
          <span className="n-pat-dash c-red" aria-hidden="true">–</span>
          <span>{left}</span>
          <span className="n-pat-dash c-red" aria-hidden="true">–</span>
          <span className="n-pat-right">{right}</span>
        </div>
      ))}
    </div>
  )
}
