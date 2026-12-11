// Notes: Modals. Copied from the handwritten pages in the same order:
// left column (Ability, Possibility, Obligation, Advice, Habits,
// Preferences, Expectation) and right column (Perfect Modals).
import { Arrow, Dash, Dots, Group, K, Note, PageTitle, Sent, Spark, Tense, U, Under } from './kit.jsx'

export default function Modallar() {
  return (
    <>
      <PageTitle>Modals</PageTitle>

      <Tense id="ability" title="Ability Modals">
        <p className="n-line">
          <span>
            <K>Can</K>
            <span className="c-green"> : </span>
            <U c="blue">Present zamanda</U> bir şeyin yapılabilir olduğunu söylerken kullanılır.
          </span>
        </p>
        <p className="n-line">
          <span>
            <K>Could</K>
            <span className="c-green"> : </span>
            <U c="blue">Past zamandaki</U> ability modalıdır.
          </span>
        </p>
        <p className="n-line">
          <span>
            <K>Be able to</K>
            <span className="c-green"> : </span>
            "Be" yapısından dolayı tüm zamanlarda çekimlenebilir.
          </span>
        </p>
      </Tense>

      <Tense id="possibility" title="Possibility Modals">
        <Dots color="dash" items={['Can', 'May', 'Could', 'Be likely to', 'Might']} />
        <Arrow symbol="⇒">
          Bunların hepsi olasılık belirtip, present zamandadır. "Be" çekiminden ötürü tüm
          zamanlarda kendine yer bulabilirler.
        </Arrow>
      </Tense>

      <Tense id="obligation" title="Obligation Modals">
        <div className="n-unders">
          <Under dot="dash" items={['must']} label="present" />
          <Under dot="dash" items={['Have to', 'Need to']} label="Çekimlerine göre tüm zamanlar olabilir." />
        </div>
      </Tense>

      <Tense id="advice" title="Advice Modals">
        <Group marker="dot" dot="dash" items={[<K>Should / Ought to</K>]} meanings={['-meli / -malı']} />
        <Group marker="dot" dot="dash" items={[<K>Must</K>]} meanings={["Should'un bir tık üst versiyonu"]} />
        <Group
          marker="dot"
          dot="dash"
          items={[<K>Had better</K>]}
          meanings={[<>Yapsan iyi olur. <U c="blue">Present</U></>]}
        />
        <p className="n-line n-indent">
          <span className="c-pink" aria-hidden="true">–</span>
          <span className="n-ink">You <b>had better</b> double check your travel documents before flying.</span>
        </p>
      </Tense>

      <Tense id="habits" title="Habits">
        <Group
          marker="dot"
          dot="dash"
          items={[<K>Used to</K>]}
          meanings={[<>Önceden yapardım, artık yapmıyorum. <U c="blue">Past</U> için kullanılır.</>]}
        />
        <Group
          marker="dot"
          dot="dash"
          items={[<K>Would</K>]}
          meanings={[<>Habits özelinde <U c="blue">used to</U> ile aynı şey.</>]}
        />
        <Note>Would genelde tekrarlanan eylemler için kullanılır.</Note>
        <Group
          marker="dot"
          dot="dash"
          items={[<K>Get used to</K>]}
          meanings={['Bir şeye alışmak. Zamanla alışmak. Çoğunlukla present ama her şey olur.']}
        />
      </Tense>

      <Tense id="preferences" title="Preferences">
        <Dots color="dash" items={['Would prefer', 'Would rather', 'Prefer']} />
      </Tense>

      <Tense id="expectation" title="Expectation">
        <Group
          marker="dot"
          dot="dash"
          items={['Be to', 'Be supposed to']}
          meanings={['Beklenti (tüm zamanlar çekimli)']}
        />
        <p className="n-line n-indent">
          <span className="c-pink" aria-hidden="true">–</span>
          <span className="n-ink">The package <b>is supposed to</b> arrive by noon.</span>
        </p>
        <p className="n-line n-indent">
          <span className="c-pink" aria-hidden="true">↳</span>
          <span>Paketin öğlene kadar ulaşması bekleniyor.</span>
        </p>
      </Tense>

      <PageTitle id="perfect-modals" color="red">Perfect Modals</PageTitle>
      <Arrow color="green">Modal + Have + V3 yapısı</Arrow>
      <Arrow>
        Buradaki tüm modallar <U c="blue">past</U> anlamındadır.
      </Arrow>

      <Tense id="should-have" color="purple" title="Should have V3 / Ought to have V3">
        <Dash>Pişmanlık belirtilen durumlar için kullanılır.</Dash>
        <Dash>
          <U c="pink">Keşke yapsaydım</U> diye çevrilir. Yani geçmişte{' '}
          <U c="pink">bir şeyi yapmalıydım fakat yapmadım</U> anlamına gelir.
        </Dash>
      </Tense>

      <Tense id="shouldnt-have" color="purple" title="Shouldn't have V3">
        <Dash>
          Yine pişmanlık belirtir. Bu sefer <U c="pink">keşke yapmasaydım</U> demek için kullanılır.{' '}
          <U c="pink">Yapmamalıydım ama yaptım.</U>
        </Dash>
        <Sent
          en={<>The company <b>should have invested</b> in cybersecurity much earlier.</>}
          tr="Şirket siber güvenliğe çok önceden yatırım yapmalıydı."
        />
        <Sent
          en={<>The researchers <b>shouldn't have ignored</b> the unexpected results.</>}
          tr="Araştırmacılar, beklenmedik sonuçları göz ardı etmemeliydi."
        />
      </Tense>

      <Tense id="may-might-could-have" color="purple" title="May / Might / Could have V3">
        <Dash>
          <U c="pink">Geçmişteki olasılık</U> desek yanlış olmaz. <U c="pink" nowrap>-mış olabilir</U>{' '}
          çevirisi uygun olur.
        </Dash>
        <Sent
          en={<>The missing file <b>might have been sent</b> to the wrong address.</>}
          tr="Kayıp dosya yanlış adrese gönderilmiş olabilir."
        />
      </Tense>

      <Tense id="could-have" color="purple" title="Could have V3">
        <Dash>
          Geçmişteki <U c="pink">yetkinlik / kabiliyet</U> için kullanılır.{' '}
          <U c="pink">Yapabilirdi</U> anlamı taşır.
        </Dash>
        <Sent
          en={<>The accident <b>could have been prevented</b> with better maintenance.</>}
          tr="Doğru düzgün bakım yapılsaydı, kaza önlenebilirdi."
        />
      </Tense>

      <Tense id="couldnt-have" color="purple" title="Couldn't / Can't have V3">
        <Dash>
          Yapamazdı, edemezdi gibi geçmişte olamayacak yetkinlikler için kullanılır. Geçmişteki
          imkânsızlıklardan da bahseder. <U c="pink" nowrap>-mış olamazdı</U> çevirisi tercih
          edilebilir.
        </Dash>
      </Tense>

      <Tense id="must-have" color="purple" title="Must have V3">
        <Dash>
          <U c="pink">Geçmişe yönelik bir çıkarım yaparken kullanılır.</U>{' '}
          <U c="pink" nowrap>-mış olmalı</U> uygun bir çeviridir.
        </Dash>
        <Sent
          en={<>The roads are wet; it <b>must have rained</b> overnight.</>}
          tr="Yollar ıslak, gece boyunca yağmur yağmış olmalı."
        />
      </Tense>

      <Tense id="mustnt-have" color="purple" title="Mustn't have V3">
        <Dash>
          <U c="pink" nowrap>-mış olamaz</U> çevirisi tercih edilir. Must have V3'ün olumsuzu.
        </Dash>
        <Note>
          Çok sık kullanılmaz. Daha çok <b>couldn't have V3</b> / <b>can't have V3</b> kullanılır.
        </Note>
      </Tense>

      <Tense id="neednt-have" color="purple" title="Needn't have V3">
        <Dash>
          <U c="pink">Yapmasına gerek yoktu. Olmasa da olurdu</U> anlamı taşır.
        </Dash>
        <Sent
          en={<>She <b>needn't have printed</b> the report because digital copies were accepted.</>}
          tr="Raporu yazdırmasına gerek yoktu, dijital kopyalar da kabul ediliyordu."
        />
      </Tense>

      <Tense id="would-have" color="purple" title="Would have V3">
        <Dash>
          Belirli bir koşula göre bir şeyi <U c="pink">yapardım / yapmazdım</U> demek için kullanılır.
        </Dash>
        <Sent
          en={<>The project <b>would have succeeded</b> if the funding had continued.</>}
          tr="Yatırımlar devam etseydi proje başarılı olurdu."
        />
      </Tense>

      <p className="n-end" aria-hidden="true">
        <Spark color="pink" size="small" />
      </p>
    </>
  )
}
