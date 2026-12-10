// Notes: Tenseler. Copied from the handwritten pages in the same order:
// left column (Present Perfect, Simple Past, Zaman uyumu) and right column
// (Past Perfect, Future Simple, Future Perfect, By the time, Since).
import {
  Arrow,
  Bolt,
  Brace,
  DotLines,
  Dots,
  Examples,
  Group,
  Mark,
  Note,
  PageTitle,
  Pattern,
  SubTitle,
  Tense,
  U,
  Wave,
} from './kit.jsx'

// Timeline: Present Perfect covers the time from the past up to now.
function PresentPerfectLine() {
  return (
    <svg className="n-timeline" viewBox="0 0 340 100" role="img" aria-label="Zaman çizgisi: geçmişten şu ana kadar olan kısım Present Perfect">
      <defs>
        <marker id="pp-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--pen-orange)" strokeWidth="1.8" strokeLinecap="round" />
        </marker>
      </defs>
      <text x="14" y="26" className="tl-label c-red">geçmiş</text>
      <line x1="16" y1="40" x2="322" y2="40" stroke="var(--pen-orange)" strokeWidth="2.2" markerStart="url(#pp-head)" markerEnd="url(#pp-head)" />
      <path d="M36 40 C 60 36, 80 44, 104 39 S 150 36, 176 40" fill="none" stroke="var(--pen-blue)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="178" cy="40" r="4.5" fill="var(--pen-orange)" />
      <text x="178" y="26" textAnchor="middle" className="tl-label c-red">şu an</text>
      <text x="300" y="62" textAnchor="middle" className="tl-label c-purple">gelecek</text>
      <path d="M36 50 Q36 60 48 60 L96 60 Q107 60 107 70 Q107 60 118 60 L166 60 Q178 60 178 50" fill="none" stroke="var(--pen-blue)" strokeWidth="1.8" />
      <text x="107" y="90" textAnchor="middle" className="tl-label c-blue">Present Perfect</text>
    </svg>
  )
}

// Timeline: Past Perfect is the past of the past.
function PastPerfectLine() {
  return (
    <svg className="n-timeline" viewBox="0 0 340 104" role="img" aria-label="Zaman çizgisi: geçmişten daha önceki nokta Past Perfect">
      <defs>
        <marker id="pf-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--pen-orange)" strokeWidth="1.8" strokeLinecap="round" />
        </marker>
        <marker id="pf-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--pen-blue)" strokeWidth="1.8" strokeLinecap="round" />
        </marker>
      </defs>
      <line x1="96" y1="36" x2="324" y2="36" stroke="var(--pen-orange)" strokeWidth="2.2" markerEnd="url(#pf-head)" />
      {[130, 212, 296].map(x => (
        <line key={x} x1={x} y1="30" x2={x} y2="42" stroke="var(--pen-orange)" strokeWidth="2" />
      ))}
      <text x="130" y="60" textAnchor="middle" className="tl-label c-red">geçmiş</text>
      <text x="212" y="60" textAnchor="middle" className="tl-label c-red">şu an</text>
      <text x="296" y="60" textAnchor="middle" className="tl-label c-purple">gelecek</text>
      <circle cx="46" cy="36" r="5" fill="var(--pen-blue)" />
      <path d="M128 26 C 110 6, 74 6, 56 26" fill="none" stroke="var(--pen-blue)" strokeWidth="1.8" markerEnd="url(#pf-blue)" />
      <line x1="46" y1="46" x2="46" y2="66" stroke="var(--pen-blue)" strokeWidth="1.8" markerEnd="url(#pf-blue)" />
      <text x="46" y="88" textAnchor="middle" className="tl-label c-blue">Past Perfect</text>
      <line x1="8" y1="94" x2="86" y2="94" stroke="var(--pen-blue)" strokeWidth="1.6" />
    </svg>
  )
}

// F-I-D-O-W + the last / the past + süre = Present Perfect
function Fidow() {
  const words = ['For', 'In', 'During', 'Over', 'Within']
  return (
    <div className="n-fidow" role="group" aria-label="For, in, during, over, within + the last veya the past + süre = Present Perfect">
      <div className="fidow-block">
        <span className="fidow-letters c-pink" aria-hidden="true">
          {words.map(w => <span key={w}>{w[0]}</span>)}
        </span>
        <Brace color="pink" />
        <ul className="fidow-words">
          {words.map(w => <li key={w}>{w}</li>)}
        </ul>
      </div>
      <span className="fidow-op c-pink">+</span>
      <div className="fidow-col">
        <span>The last</span>
        <span>The past</span>
      </div>
      <span className="fidow-op c-pink">+</span>
      <div className="fidow-col">
        <small className="c-pink">months · decades · ten years</small>
        <span>süre</span>
      </div>
      <span className="fidow-op c-pink">=</span>
      <div className="fidow-col fidow-result">
        <span>Present</span>
        <span>Perfect</span>
      </div>
    </div>
  )
}

export default function Tenseler() {
  return (
    <>
      <PageTitle>Tenseler</PageTitle>

      <Tense id="present-perfect" title="Present Perfect" formula="(have + V3)">
        <PresentPerfectLine />
        <Arrow>Geçmiş ile şimdiki zaman arasını kapsayan tense.</Arrow>
        <Arrow>
          Geçmişle çok alakası yoktur. Günümüze dair bir şeyler anlatır. Şu anı etkileyen eylemlerden
          bahseder.
        </Arrow>
        <Arrow>
          Eylemin ne zaman yapılıp yapılmadığıyla ilgilenmez.{' '}
          <U c="pink">Eylem yapılmış mı yapılmamış mı, buna bakar.</U> Eğer bir eylemin ne zaman
          yapıldığı önemliyse ve biliniyorsa bu zaten <U c="pink">simple past</U> olur.
        </Arrow>
        <DotLines
          items={[
            'Eylemin olup olmaması zamanından önemliyse kullanılır.',
            'Geçmişten günümüze, halen devam eden eylemler için kullanılır.',
            <U c="pink">Tecrübelerden bahsederken kullanılır.</U>,
          ]}
        />
        <Examples
          items={[
            <>I <b>have visited</b> Cappadocia twice.</>,
            <>She <b>has never attended</b> an international conference.</>,
            <><b>Have</b> you ever <b>read</b> a novel by Victor Hugo?</>,
          ]}
        />
        <SubTitle>Ne ile kullanılır?</SubTitle>
        <Dots
          items={[
            'Just', 'Recently', 'Lately', 'Thus far', 'Until now',
            'Already', 'yet', 'Still', 'Since', 'Ever since',
            'Ever', 'Never', 'So far', 'For', 'All my life',
          ]}
        />
        <Fidow />
        <Note>
          Bu 3 parçanın da bir arada olması lazım. Biri bile yoksa olmayabilir. Soruya bakmak lazım.
        </Note>
      </Tense>

      <Tense id="simple-past" title="Simple Past">
        <Arrow>
          Geçmişte eylemin ne zaman yapıldığının net olarak bilindiği durumlarda kullanılır.
        </Arrow>
        <SubTitle>Ne ile kullanılır?</SubTitle>
        <Dots
          items={[
            'yesterday', 'ago', 'last night', 'in 1971',
            'Between 1960–2000', 'From 1300–1500', 'During WW II', 'In the past',
            'Previously / formerly', 'Initially', <>Once <Mark /></>, <>Until recently <Mark /></>,
          ]}
        />
      </Tense>

      <section id="zaman-uyumu" className="n-section">
        <Wave />
        <SubTitle>Zaman uyumu işi</SubTitle>
        <div className="n-zu">
          <p className="n-line">
            <span className="c-orange" aria-hidden="true">–</span>
            <span>Zaman bağlacı varsa</span>
          </p>
          <div className="n-zu-rules">
            <p><span className="c-green">→</span> past – past</p>
            <p><span className="c-green">↳</span> present – present / future</p>
          </div>
          <p className="n-zu-hint c-pink">Kesin değil ama çoğunlukla</p>
        </div>
      </section>

      <Tense id="past-perfect" title="Past Perfect" formula="(Had + V3)">
        <PastPerfectLine />
        <Arrow>
          Geçmişteki bir olaydan daha da önce gerçekleşen eylemleri belirtmek için kullanılır.
        </Arrow>
        <Arrow>
          <U c="pink">Geçmişin geçmişi</U> <span className="c-blue">←</span>
        </Arrow>
        <Examples
          items={[<>The train <U c="green">had left</U> <U c="green">before</U> we reached the station.</>]}
        />
        <SubTitle>Ne ile kullanılır?</SubTitle>
        <Dots
          items={[
            'Before', 'After', 'When',
            'Already / yet', 'Once', 'For',
            <>By + past tarih <Mark /></>, <>By the time <Mark /></>,
          ]}
        />
        <Examples
          items={[
            <>By 1900, many European cities <b>had developed</b> extensive railway networks.</>,
            <>By the time we arrived, the bus <U c="green">had left</U>.</>,
          ]}
        />
        <p className="n-line n-indent">
          <span className="c-pink" aria-hidden="true">↳</span>
          <span>by the time + Simple past, Past perfect</span>
        </p>
      </Tense>

      <Tense id="future-simple" title="Future Simple" formula="(will / be going to)">
        <Group
          marker="arrow"
          items={['am/is/are + going to']}
          meanings={[
            <>Gelecek için kullanılır. <U c="pink">"Yapacak"</U> anlamını taşır. Will'e göre daha kesindir.</>,
          ]}
        />
        <Group
          marker="arrow"
          items={['was/were + going to']}
          meanings={[<>Past için kullanılır. <U c="pink">"Yapacaktı / yapacaktım"</U> anlamı taşır.</>]}
        />
        <Dots items={['Tomorrow', 'Next ...', 'Soon / later', 'in the future', 'One day', 'In 2 weeks']} />
        <Group
          marker="bolt"
          items={[<U c="blue">Before long</U>]}
          meanings={['Çok geçmeden / kısa süre içerisinde anlamlarını taşır ve gelecek için kullanılır.']}
        />
        <Group
          marker="bolt"
          items={[<U c="blue">Long before</U>]}
          meanings={['Çok önceden anlamı taşır. Geçmiş için kullanılır.']}
        />
      </Tense>

      <Tense id="future-perfect" title="Future Perfect" formula="(will + have V3)">
        <Arrow>"Yapmış olacak" anlamını verir. Çok nadir kullanım alanları vardır.</Arrow>
        <Arrow>Gelecekte tamamlanmış bir noktadan bahsedilir.</Arrow>
        <Group
          marker="dot"
          items={['By the time', 'By + gelecek tarih']}
          meanings={['Çok yüksek ihtimalle bu kalıpla kullanılacaktır.']}
        />
        <Examples
          items={[
            <>By next Friday, she <b>will have completed</b> the report.</>,
            <>By the time you arrive, we <b>will have finished</b> dinner.</>,
          ]}
        />
      </Tense>

      <div className="n-pattern-box">
        <section id="by-the-time" className="n-section">
          <SubTitle both>By the time kullanım durumları</SubTitle>
          <Pattern
            rows={[
              ['By the time + V0', 'will have V3'],
              ['By the time + V2', 'V2'],
              ['By the time + V2', 'Had V3'],
            ]}
          />
        </section>
        <section id="since" className="n-section">
          <SubTitle both>Since kullanım durumları</SubTitle>
          <Pattern
            rows={[
              ['Since + V2', <>Have V3 / <span className="n-circle">Had V3</span> <small className="c-pink">nadir</small></>],
              ['Since + tarih', 'Had V3'],
            ]}
          />
        </section>
      </div>

      <p className="n-end" aria-hidden="true">
        <Bolt color="pink" small />
      </p>
    </>
  )
}
