// Notes: Bağlaçlar (conjunctions). Copied from the handwritten pages in
// the same order: page 1 (Either/Neither, Zıtlık, Neden, Sonuç) and
// page 2 "Bağlaçlar Devam" (Koşul, Ek, Amaç).
import { Aside, Ex, Group, Note, PageTitle, Section, Spark, Star, U, Wave } from './kit.jsx'

export default function Baglaclar() {
  return (
    <>
      <PageTitle>Bağlaçlar (Conjunctions)</PageTitle>

      <section id="either-neither" className="n-section n-intro">
        <p className="n-line">
          <span className="n-arrow c-red" aria-hidden="true">→</span>
          <span>
            <b>Either ... or</b>
            <span className="c-orange"> : </span>İkisinden biri
          </span>
        </p>
        <p className="n-line">
          <span className="n-dot red" aria-hidden="true" />
          <span>
            <b>Neither ... nor</b>
            <span className="c-orange"> : </span>Seçeneklerin hiçbiri (olumsuz)
          </span>
        </p>
      </section>

      <Section id="zitlik" title="Zıtlık Bağlaçları">
        <Group
          items={['Although', 'Though', 'Even though', 'Even if', 'Much as']}
          meanings={['-e rağmen', 'olsa bile']}
          aside={
            <Group
              small
              brace="blue"
              marker="spark"
              items={['While', 'Whereas']}
              meanings={['yerine göre bu gruba dahil olabilirler']}
            />
          }
        />
        <Note>
          Bu bağlaçlar iki cümle arasındaki zıtlığı belirtmek için kullanılır. Kendilerinden sonra
          bir cümle beklerler. Yan cümle sayılırlar.
        </Note>
        <Wave />
        <Star>
          <b>Whereas</b>
          <span className="c-orange"> : </span>oysa, halbuki, iken anlamlarını karşılar.
        </Star>
        <Note>
          While ve whereas pratikte zıtlık katıp, aynı "although" gibi anlam taşısalar da spesifik
          ayrışmalara bakıldığında bu iki kalıp özneleri ayrı olanlardan bahsedebilir. İnce detay,
          çok düşünmeye gerek yok.
        </Note>
        <Wave />
        <Group items={['despite', 'in spite of']} meanings={['-e rağmen', '-sa bile']} />
        <Note>
          Yine zıtlık durumunda kullanılır ve "Although" grubuyla aynı anlamı taşır. Fark olarak
          kendilerinden sonra isim (Ving) ararlar. Cümle alamazlar.
        </Note>
        <Wave />
        <Group items={['regardless of', 'irrespective of']} meanings={['-e bakılmaksızın', 'ne olursa olsun']} />
        <Group items={['unlike', 'contrary to', 'as opposed to']} meanings={['aksine', 'tersine']} />
        <Note>Zıtlık durumunda kullanılan diğer bağlaçlar. Arkasından isim (Ving) beklerler.</Note>
        <Wave />
        <Group items={['However']} meanings={['Ancak, bununla birlikte']} />
        <Group items={['But / yet']} meanings={['Ama, yine de']} />
        <Group items={['nevertheless', 'nonetheless']} meanings={['Buna rağmen, bununla birlikte', 'yine de']} />
        <Group items={['Even so']} meanings={['Yine de, buna rağmen']} />
        <Group items={['Still / yet / all the same']} meanings={['Yine de']} />
        <Group items={['On the contrary']} meanings={['Aksine, tam tersine']} />
        <Group items={['On the other hand']} meanings={['Öte yandan']} />
        <Group items={['In contrast', 'by contrast', 'conversely']} meanings={['Aksine', 'Tersine']} />
        <Note>
          Cümle başlarında, virgül / noktalı virgülden sonra gelmeyi severler. Zıtlık anlamı katmaya
          devam ederler.
        </Note>
      </Section>

      <Section id="neden" title="Neden Bağlaçları">
        <Group
          items={['Because', 'As', 'Since']}
          meanings={[
            <><span className="c-blue">→</span> Çünkü</>,
            '-dığı için',
            <><span className="c-blue">→</span> madem</>,
          ]}
          aside={<Aside>inasmuch as</Aside>}
        />
        <Group items={['now that']} meanings={['madem ki, ... için, madem']} />
        <Group
          items={['given that', 'considering that', 'seeing that']}
          meanings={['-e göre', '... göz önüne alındığında', 'farz edelim ki']}
        />
        <Group items={['in that']} meanings={['... bakımından, çünkü, madem']} />
        <Group
          items={['for']}
          meanings={[<>Çünkü <span className="c-blue">⇒</span> cümle ortasında, virgülden sonra</>]}
        />
        <Note>
          Bunlar genellikle "çünkü, madem, madem ki" gibi yorumlanıp arkasından cümle isteyen{' '}
          <U c="green">neden/sebep</U> bağlaçlarıdır.
        </Note>
        <Note>Bir şeyin sebebini/nedenini açıklarlar.</Note>
        <Wave />
        <Group
          items={['Because of', 'Due to', 'Owing to', 'On account of', 'On the grounds that']}
          meanings={['-den dolayı', '-den ötürü', '-e bağlı olarak', '-e göre', '... olduğundan']}
        />
        <Note>
          Yine aynı şekil sebep/neden belirtirler. Fark olarak bunlar arkasından isim veya Ving
          isterler.
        </Note>
        <Group items={['Thanks to']} meanings={['sayesinde']} />
        <Note>
          Temelde yukarıdakilerle aynı işleve sahip ve aynı metotla çalışır. Çoğunlukla "olumlu"
          şeyler için kullanılır.
        </Note>
        <Group items={['as a result of']} meanings={['-in sonucu olarak']} />
        <Group items={['in view of, in light of']} meanings={['göz önüne alınarak, ... nedeniyle']} />
        <Note>Aynı mantık aynı yapı.</Note>
      </Section>

      <Section id="sonuc" title="Sonuç Bağlaçları">
        <Group items={['So']} meanings={['Bu yüzden, bu nedenle']} />
        <Group
          items={['Therefore', 'hence', 'for this reason', 'that is why', 'this is why']}
          meanings={['Bu nedenle', 'dolayısıyla', 'işte bu yüzden']}
        />
        <Group items={['Thus']} meanings={['Böylelikle, böylece, bu yüzden']} />
        <Group items={['consequently', 'as a consequence', 'as a result']} meanings={['Sonuç olarak']} />
        <Group
          items={['so ... that', 'such ... that']}
          meanings={['o kadar ... ki']}
          aside={<Aside>"So" sonrası sıfat veya zarf gelir.</Aside>}
        />
        <Note>Sebebi/nedeni verilmiş bir olayın sonucunu göstermek için kullanılırlar.</Note>
      </Section>

      <Section id="kosul" title="Koşul Bağlaçları">
        <Group items={['if']} meanings={['Eğer']} />
        <Note color="orange">
          If'ten sonra <U c="red">"will" kullanılmaz.</U>
        </Note>
        <Group items={['unless']} meanings={['-mezse, -medikçe, olmazsa']} />
        <Note color="orange">
          "<U c="pink">If ... not</U>" demektir. <U c="green">Arkasından olumlu fiil</U> gelir.
          Kendisi zaten olumsuzluk katar.
        </Note>
        <Group
          items={['provided that', 'providing that']}
          meanings={['şartıyla', 'koşuluyla']}
          aside={<Aside color="red">on condition that</Aside>}
        />
        <Note color="red">Gelen şart, sonuç için elzem.</Note>
        <Group items={['as long as', 'so long as']} meanings={['... olduğu sürece', 'şartıyla']} />
        <Group items={['only if']} meanings={['Ancak ... ise (tek koşul)']} />
        <Group items={['otherwise', 'or else']} meanings={['Aksi takdirde', 'yoksa']} />
      </Section>

      <Section id="ek" title="Ek Bağlaçları">
        <Group
          items={['moreover', 'furthermore', 'besides', 'in addition', 'also', 'as well as', 'indeed']}
          meanings={['yanı sıra', 'ek olarak', 'üstelik', 'ayrıca', 'dahası']}
        />
        <Wave />
        <Group items={['What is more']} meanings={['Dahası, üstelik']} />
        <Group items={['along with', 'together with']} meanings={['Bununla birlikte', '... ile birlikte']} />
        <Group items={['aside from', 'apart from']} meanings={['... nın dışında', 'ek olarak']} />
      </Section>

      <Section id="amac" title="Amaç Bağlaçları">
        <Group items={['in order to', 'so as to']} meanings={['... mek/mak için', 'amacıyla']} />
        <Note color="red">
          "She works hard <b>so as to</b> succeed." Kendilerinden sonra V0 isterler. Bir şeyi
          yapmak/etmek için anlamı vardır.
        </Note>
        <Wave />
        <Group items={['so that', 'in order that']} meanings={['için', '... olsun diye']} />
        <Note color="orange">Arkasından cümle gelir ve genellikle modal kullanılır.</Note>
        <Group items={['lest']} meanings={['... olmasın diye, korkusu ile, -mamak için']} />
        <Note color="orange">
          Kendisi olumsuz anlam taşır. Bir şey, bir durum olmasın, gerçekleşmesin anlamlarına gelir.{' '}
          <U c="red">Kendisinden sonra "not" gelmez.</U>
        </Note>
        <Ex en={<>He ran <b>lest</b> he should miss the train.</>} tr="Treni kaçırmamak için koştu." />
        <Note color="red">In order to'nun olumsuz hali gibi düşünülebilir.</Note>
        <Group items={['for fear that', 'for fear of Ving']} meanings={['"lest" ile benzer anlam']} />
        <Wave />
        <Group items={['in case']} meanings={['... olabilir diye, ihtimaline karşı']} />
        <Note color="orange">Koşul değil de önlem olarak düşünülebilir.</Note>
        <Ex en={<>Take an umbrella <b>in case</b> it rains.</>} />
        <Wave />
        <Group items={['to this end', 'for this purpose']} meanings={['Bu amaçla']} />
      </Section>

      <p className="n-end" aria-hidden="true">
        <Spark color="pink" size="small" />
      </p>
    </>
  )
}
