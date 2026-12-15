# Yemek Tarifi Sitesi

Veri Tabanı 2 dönem projesi. Supabase (PostgreSQL) tabanlı yemek tarifi sitesi.

**Canlı site:** https://yigitpolat07.github.io/yemek-tarifi/

## Özellikler

- 7 kategori, 80 tarif; arama ve kategori filtresi
- **Elimdekilerle Ne Yapabilirim?** Seçilen malzemelerle yapılabilecek tarifler (Supabase'deki `tarif_eslestir` SQL fonksiyonu)
- Kullanıcı girişi (Supabase Auth); tarif ekleme, kendi tarifini düzenleme ve silme (RLS kuralları)
- Favori tarifler
- View'lardan beslenen rapor sayfası

## Dosyalar

| Dosya | Görevi |
| --- | --- |
| index.html | Tarif listesi, arama, kategori |
| tarif.html | Tarif detayı, favori butonu, düzenle/sil |
| malzemelerim.html | Elimdekilerle ne yapabilirim? |
| giris.html | Giriş ve kayıt |
| tarif-ekle.html | Yeni tarif formu |
| favorilerim.html | Favori tarifler |
| rapor.html | Kategori, malzeme ve zorluk raporu |
| baglanti.js | Supabase bağlantısı |
| stil.css | Görünüm |
