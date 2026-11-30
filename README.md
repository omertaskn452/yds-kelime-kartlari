# YDS Kelime Kartları

YDS çalışması için basit bir kelime kartı uygulaması. React + Vite ile yazıldı,
telefonda ve bilgisayarda tarayıcıdan çalışır.

**Canlı adres:** https://omertaskn452.github.io/yds-kelime-kartlari/

`main` dalına her push'ta GitHub Actions siteyi yeniden derleyip yayınlar.

- Ana ekranda koleksiyonlar listelenir, birine dokununca kartlar hemen başlar.
- Yön seçimi: **EN → TR** veya **TR → EN**.
- Kart sayısı: **20 / 30 / 50 / 100 / Tümü** (kartlar her turda karışık gelir).
- Kartı çevirdikten sonra **Doğru** veya **Yanlış** ile kendin işaretlersin.
- Tur sonunda doğru/yanlış sayısı, yüzde ve yanlış kelimelerin listesi gelir.
  **Yanlışları tekrar et** ile sadece yanlışlar tekrar sorulur.
- Bir kelimenin birden fazla anlamı olabilir; kartta numaralı liste olarak görünür.
- Uygulamanın içinden koleksiyon oluşturulur, kelime eklenir, düzenlenir ve silinir.
- Seçilen yön ve kart sayısı tarayıcıda hatırlanır.

Klavye: `Boşluk` çevir · `←` yanlış · `→` doğru · `Z` geri al.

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
