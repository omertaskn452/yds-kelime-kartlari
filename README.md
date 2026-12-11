# YDS Kelime Kartları

YDS çalışması için basit bir kelime kartı uygulaması. React + Vite ile yazıldı,
telefonda ve bilgisayarda tarayıcıdan çalışır.

**Canlı adres:** https://omertaskn452.github.io/yds-kelime-kartlari/

`main` dalına her push'ta GitHub Actions siteyi yeniden derleyip yayınlar.

- Ana ekranda koleksiyonlar listelenir, birine dokununca kartlar hemen başlar.
- Yön seçimi: **EN → TR** veya **TR → EN**.
- Kart sayısı: **20 / 30 / 50 / 100 / Tümü** (kartlar her turda karışık gelir).
- Bir tur üç gruptan karışık kurulur (**Tümü** hariç):
  - **%70 görülmemiş** kelimeler (o cihazda hiç cevaplanmamış), rastgele.
  - Kalan %30 görülmüş kelimeler. Bunun yaklaşık **%65'i son cevabı Yanlış
    ya da Boş** olan kelimeler, gerisi son cevabı **Doğru** olan kelimeler.
    Bu iki grupta en uzun süredir görülmeyen kelime önce gelir.
  - 20 kartlık turda: 14 görülmemiş, 4 yanlış, 2 doğru.
  - Bir grupta yeterli kelime yoksa boş yerler önce yanlışlardan, sonra
    görülmemişlerden, en son doğrulardan doldurulur. Bütün kelimeler
    görülünce turlar yaklaşık %65 yanlış, %35 doğru kelimeyle devam eder.
  - Oranlar `src/lib/deck.js` içindeki `MIX` sabitindedir.
  - Cevaplar sadece o cihazın tarayıcısında tutulur. Telefon ve bilgisayarın
    ilerlemesi ayrıdır. **Geri al** kaydı da geri alır.
- Kartı çevirdikten sonra **Doğru** veya **Yanlış** ile kendin işaretlersin.
- Emin değilsen kartı çevirmeden **Boş** bırakırsın. Kartı çevirdikten sonra
  (cevabı gördüğün için) Boş seçilemez.
- Tur sonunda sonuç sayfası gelir: yüzde ve doğru/yanlış/boş sayısı. Boş kart,
  sınavdaki gibi puan getirmez.
- Sonuç sayfasında iki ayrı bölüm olur:
  - **Boşları çöz**: Boş kartlar aynı turda tekrar gelir ve cevapların o turun
    sonucuna sayılır.
  - **Yanlışları tekrar et**: Yanlışlar ayrı bir tekrar turunda sorulur. İlk
    turun sonucu değişmez.
- **Bu turdaki kelimeler** listesinde turdaki bütün kartlar, geliş sırasıyla
  ve son cevabınla görünür: ✓ doğru, ✕ yanlış, ◌ boş. Boş kartların anlamı
  gizlidir (hâlâ çözülebilirler); **Anlamı göster** ile açılır. Listenin
  üstünde **Hepsi / Yanlış / Boş / Doğru** filtresi vardır.
- Bir kelimenin birden fazla anlamı olabilir; kartta numaralı liste olarak görünür.
- 🔊 düğmesi İngilizce kelimeyi sesli okur (tarayıcının kendi sesi, Amerikan
  İngilizcesi; ücretsiz, anahtar gerekmez). Düğme kartın İngilizce yüzündedir
  ve kartı çevirmez. **TR → EN** yönünde cevabı vermemek için kart çevrilmeden
  görünmez. Sonuç sayfasındaki listede her kelimenin yanında da vardır.
  Ses kalitesi cihaza ve tarayıcıya göre değişir.
- Uygulamanın içinden koleksiyon oluşturulur, kelime eklenir, düzenlenir ve silinir.
- Seçilen yön ve kart sayısı tarayıcıda hatırlanır.

## Notlarım

Ana ekranın altındaki **Notlarım** bölümünde el yazısı ders notlarının dijital
hâli var: **Bağlaçlar**, **Tenseler** ve **Modallar**. Sayfalar kâğıttaki görünümü taklit
eder: renkli başlıklar, kelime grubunu anlamına bağlayan süslü parantezler,
⚡ dikkat notları, mavi dalgalı ayırıcılar ve zaman çizgisi çizimleri.
Sayfanın üstündeki düğmeler ilgili konuya götürür.

- İçerik: `src/notes/Baglaclar.jsx`, `src/notes/Tenseler.jsx`, `src/notes/Modallar.jsx`
- Yapı taşları (parantezli grup, not, örnek, çizgi …): `src/notes/kit.jsx`
- Sayfa listesi ve konu düğmeleri: `src/notes/index.js`

Klavye: `Boşluk` çevir · `←` yanlış · `↓` veya `B` boş · `→` doğru · `S` dinle · `Z` geri al.

## Kelime formatı

Her satıra bir kelime yazılır:

```text
abandon = terk etmek, vazgeçmek
yield = (ürün, sonuç) vermek; boyun eğmek
```

- Solda İngilizce, sağda Türkçe. Arada `=` var.
- **Virgül (`,`)**: aynı anlamdaki kelimeler (eş anlamlılar).
- **Noktalı virgül (`;`)**: farklı bir anlam. Kartta ayrı satır olur.
- `#` ile başlayan satırlar ve boş satırlar atlanır. Başlık için kullanılabilir:
  `# Deneme 3 — Kelimeler`
- Excel'den iki sütun (İngilizce, Türkçe) kopyalayıp yapıştırmak da çalışır.

Uygulamada **Düzenle → Liste yapıştır** bölümü bu formatı okur.

## Uygulamadan kelime ekleme

Eklenen kelimeler bu depodaki koleksiyon dosyalarına commit olarak yazılır.
Böylece telefon ve bilgisayar aynı kelimeleri görür. Bunun için her cihazda bir
kere GitHub token girilir (**Ayarlar** → GitHub bağlantısı):

1. https://github.com/settings/personal-access-tokens/new adresinde
   **Fine-grained token** oluştur.
2. **Repository access**: *Only select repositories* → `yds-kelime-kartlari`.
3. **Permissions → Contents**: *Read and write*.
4. Token'ı uygulamada **Ayarlar** ekranına yapıştır.

Token sadece o cihazın tarayıcısında saklanır.

## Dosya yapısı

Her koleksiyon `src/data/collections/` içinde ayrı bir JSON dosyasıdır.
Dosya adındaki sayı (`01-`, `02-` …) ana ekrandaki sırayı belirler.
Birden fazla anlamı olan kelimede `tr` bir listedir.

```json
{
  "name": "Koleksiyon adı",
  "description": "Kısa açıklama",
  "words": [
    { "en": "abandon", "tr": "terk etmek, vazgeçmek" },
    { "en": "yield", "tr": ["(ürün, sonuç) vermek", "boyun eğmek"] }
  ]
}
```

## Çalıştırma

```bash
npm install
npm run dev
```

Uygulama `http://localhost:5174` adresinde açılır. Yayın için `npm run build`,
çıktı `dist/` klasörüne yazılır.

Geliştirme sunucusunda **Ayarlar**'a `mock-test` yazılırsa uygulama gerçek GitHub
yerine `dev/mock-github.js` içindeki sahte API'yi kullanır. Değişiklikler sadece
bellekte tutulur, diskteki dosyalar değişmez. `mock-readonly` her yazmada 403 döner.
