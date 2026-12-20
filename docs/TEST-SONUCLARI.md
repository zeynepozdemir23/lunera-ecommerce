# Lunera test sonuçları • 20 Aralık 2026

## Son bağımlılık değişikliğinden sonra

| Komut | Sonuç |
|---|---|
| npm test | 9 geçti, 0 başarısız. Katalog, Türkçe arama, filtreler, HTTP, CORS, hata yanıtları, bileşenler ve menü hedefleri kontrol edildi. |
| npm run typecheck | Katalog isteğindeki TS2321 hatası giderildikten sonra geçti. |
| npm run build | Üretim derlemesi tamamlandı. |
| npm run generate | 218 rota üretildi. |
| npm run audit:links | 218 HTML sayfasında 13.427 bağlantı tarandı. Çözümlenemeyen dahili hedef sayısı 0. |

Bağlantı taraması dosya hedeflerini kontrol eder. Form, düğme ve dış bağlantı davranışlarını ayrıca denemek gerekir.

## Windows ve Chrome üzerinde önceki kontroller

- Ayrı klasörde .env ve node_modules olmadan npm install ve npm start ile ana sayfa açıldı. Bu deneme son paket değişikliğinden önce yapıldı.
- Masaüstü, iPhone 16, iPhone SE ve iPad Mini boyutlarında örnek ekranlar incelendi. Mobil menü, sepet ve tablet ana sayfası görüntülendi. Kontrol edilen sayfalarda kullanıcı konsol hatası bildirmedi.
- Firebase Authentication panelinde test üyeliği göründü. Demo sipariş numarası ile Firestore orders kaydındaki numara eşleşti. Başka kullanıcıya ait verinin reddi ayrıca sınanmalı.

## Açık bulgular

- npm audit fix sonrasında 14 orta, 7 yüksek seviyeli bulgu kaldı. Toplam önce 20 idi. Zorunlu sürüm yükseltmesi uygulanmadı.
- Statik üretimde 500 kB üzeri JavaScript parçaları ve Nitro cache-driver.js çözümlemesi için uyarı alındı.
- Güncel bağımlılıklarla sıfırdan kurulum, üretim sunucusu ve tüm referans ekranlarının birebir karşılaştırması henüz doğrulanmadı.
