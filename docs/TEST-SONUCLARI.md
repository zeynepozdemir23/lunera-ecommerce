# 22 Aralık 2026 · Son proje güncellemesi

- 10 test geçti. Tür kontrolü, üretim derlemesi ve statik üretim başarıyla tamamlandı. Nuxt 3.20.2 ve Nitro 2.14.0 ile mevcut bağımlılıklar kullanıldı. Windows kilit dosyasından yeni kurulum yapılmadı.
- 234 HTML sayfasında 14.718 bağlantı tarandı. Çözümlenemeyen dahili hedef sayısı 0.
- Yerel Express ve Nuxt üretim sunucularında 151 farklı menü adresi HTTP 200 döndürdü. Bunların 146 kategori, koleksiyon ve hediye listesinde en az bir ürün kartı bulundu.
- 136 ürün detayında ilgili ürün kodunun WebP yolu ve dosyanın varlığı doğrulandı. Geçersiz bir ürün ve kategori adresi 404 döndürdü.
- Yerel demo modunda Pinia ve bellek içi depolama ile yalnızca favori ekleyen misafirin giriş ve çıkışı, kuponlu sepet aktarımı ve kullanıcıya ait favorilerin geri yüklenmesi kontrol edildi.
- Bu sürümde gerçek tarayıcı etkileşimleri, mobil ve tablet görünümü, hidrasyon ve canlı Firebase yeniden sınanmadı. Önceki güvenlik taraması sonuçları aşağıdadır. Derlemede büyük JavaScript paketi uyarısı sürüyor.

# 21 Aralık 2026 · Kış vitrini

- 10 otomatik kontrol geçti. Menü testi, kategori seçimlerinin boş sonuç vermediğini denetler.
- TypeScript kontrolü, üretim derlemesi ve statik üretim tamamlandı.
- 234 HTML sayfası, 14701 bağlantı, 0 çözümlenemeyen dahili hedef.
- Üretilen ana sayfada kampanya grubu bir kez yer alıyor. Erkek, Çocuk, Zincir, Altın ve Pırlanta HTML çıktılarında ürün kartları ve alt seçimler bulundu.
- Kontroller çalışma ortamında Nuxt 3.20.2 ve Nitro 2.14.0 ile yapıldı. Kullanıcının kilit dosyası değiştirilmedi. Büyük JavaScript paketi uyarısı var.
- Aşağıdaki Windows ve Firebase sonuçları önceki sürüme aittir. Güncel arayüzün tarayıcıda ve cihaz genişliklerinde kontrolü bekliyor.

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
