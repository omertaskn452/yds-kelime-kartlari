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
- Seçilen yön ve kart sayısı tarayıcıda hatırlanır.

Klavye: `Boşluk` çevir · `←` yanlış · `→` doğru · `Z` geri al.

## Çalıştırma

```bash
npm install
npm run dev
```

Uygulama `http://localhost:5174` adresinde açılır. Yayın için `npm run build`,
çıktı `dist/` klasörüne yazılır.

## Koleksiyon ekleme

Her koleksiyon `src/data/collections/` içinde ayrı bir JSON dosyasıdır.
Dosya adındaki sayı (`01-`, `02-` …) ana ekrandaki sırayı belirler.

```json
{
  "name": "Koleksiyon adı",
  "description": "Kısa açıklama",
  "words": [
    { "en": "abandon", "tr": "terk etmek, vazgeçmek" },
    { "en": "acquire", "tr": "edinmek, elde etmek" }
  ]
}
```

Yeni dosya eklemek yeterli, kodda başka bir değişiklik gerekmez.
