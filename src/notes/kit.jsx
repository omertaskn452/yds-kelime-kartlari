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

// Text with a colored pen underline.
export function U({ c = 'pink', children }) {
  return <span className={`n-u u-${c}`}>{children}</span>
}

// The big title of a notes page, with a star on both sides.
export function PageTitle({ children }) {
  return (
    <h2 className="n-page-title">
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

// A tense heading: red dot, red underlined name and the formula.
export function Tense({ id, title, formula, children }) {
  return (
    <section id={id} className="n-section">
      <h3 className="n-tense">
        <span className="n-dot red" aria-hidden="true" />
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
// aside: a small extra note under the meanings.
export function Group({ items, meanings, marker = 'dash', brace = 'pink', aside = null, small = false }) {
  return (
    <div className={`n-group${small ? ' small' : ''}`}>
      <ul className={`n-items m-${marker}`}>
        {items.map((item, i) => (
          <li key={i}>
            {marker === 'spark' && <Spark color="orange" size="small" />}
            {marker === 'dot' && <span className="n-dot green" aria-hidden="true" />}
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

// A line that starts with a blue arrow.
export function Arrow({ color = 'blue', children }) {
  return (
    <p className="n-line">
      <span className={`n-arrow c-${color}`} aria-hidden="true">→</span>
      <span>{children}</span>
    </p>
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

// Words with colored dots, in columns.
export function Dots({ items, color = 'green' }) {
  return (
    <ul className="n-dots">
      {items.map((s, i) => (
        <li key={i}>
          <span className={`n-dot ${color}`} aria-hidden="true" />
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
