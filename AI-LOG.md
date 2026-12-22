# Yapay zeka / agentic coding kullanım günlüğü
Tarih: 19 Aralık 2026. Araç: ChatGPT/Codex agentic coding, terminal, Vue derleyicisi, ImageGen ve tarayıcı. Kayıtlar aynı geliştirme oturumunda gerçekleşen ajan çalışmasını yansıtır. İlk 18 kayıt ajan oturumunu kapsar. Sonraki bölüm yerel uygulama ve doğrulama adımlarını içerir.

| # | İstem / görev | Üretilen çıktı | Eleştiri ve doğrulama |
|--:|---|---|---|
| 1 | Proje PDF'ini analiz et | Sayfa/teknoloji/sayısal kabul şartları çıkarıldı | PDF kapsamına göre 15+ sayfa gerektiği doğrulandı. |
| 2 | Referans sitenin navigasyonunu incele | Atasay ana menü, altın mega menüsü, footer, özel günler, sertifika ve sipariş takibi envanteri | Tam ekran envanteri değil; görülen ana navigasyon ve altın alt menüsü esas alındı. |
| 3 | Özgün ve etik marka tasarla | Lunera, koyu yeşil/altın renk paleti, özgün semantik yerleşim | Atasay ile bağlantısı olmayan kurgusal marka; logo ve görsel kopyalanmadı. |
| 4 | Özgün örnek görseller üret | ImageGen hero ve 12 ürün görseli atlası | Ürünler gerçeği yansıtmayan örnekler; atlas gözle kontrol edildi. |
| 5 | Nuxt 3 + TS strict iskelet kur | package.json, nuxt.config.ts, routeRules, .env.example | Kurulum npm ile tamamlandı; TypeScript denetimi çalıştırıldı. |
| 6 | 100+ ürün ve REST API oluştur | 120 ürün, 12 kategori, 8 marka, koleksiyon, kampanya, öneri, yorum, mağaza JSON | 8 otomatik testten katalog sayısı, birleşik filtre ve 404 testleri geçti. |
| 7 | Atomic Design bileşenlerini yaz | 15 atom, 13 molecule, 14 organism | Atom/molecule store çağrıları yapılmadı; SFC parse testi yazıldı. |
| 8 | Pinia ve Firebase veri akışı planla | auth, cart, favorites, catalog, ui, account store; Firebase plugin, güvenlik kuralları | Kimlik bilgisi verilmedi; Firebase cloud bağlantısı test edilemedi; localStorage demo modu ekledim. |
| 9 | Ürün arama ve filtreleme akışını oluştur | Türkçe normalizasyon, sıralama, sayfalama, alt kategoriler, hızlı görünüm | REST filtre ve sayfalama testleriyle doğrulandı. |
| 10 | Ödeme akışını aşamalı planla | Adres → kargo → ödeme → onay, test kartı ve sipariş kaydı | Gerçek işlem yok. Sepet boşsa middleware koruması; form kuralları eklendi. |
| 11 | Hesap ekranlarını tamamla | Profil, sipariş detayları, adres modalı, favoriler ve değerlendirmeler | Demo test kullanıcısı ve örnek sipariş için seed eklendi. |
| 12 | Tüm gözlenen kurumsal bağlantıları işlevsel kıl | Bilgi rotaları, mağaza, SSS, iletişim, sertifika, blog, site haritası | Menü hedefleri dosya/veri eşlemesi test edildi; birebir tüm canlı URL'ler iddia edilmiyor. |
| 13 | Derleme ve TS doğrula | Typecheck, build ve generate çalıştırıldı | İlk derlemede sipariş onayı kapanış etiketi hatası düzeltildi; required doğrulayıcısı açık import edildi. |
| 14 | SSG kök sayfa tekrar üret | Nuxt payloadExtraction kapatıldı | Unstorage '/' anahtar hatası giderildi; SSG ve SSR ayrı yapılandırıldı. |
| 15 | Statik çıktı katalog erişimini iyileştir | Sunucu proxy, istemci için aynı demo katalog fonksiyonuna fallback | SSR'de Express öncelikli, statik üretimde canlı API yoksa örnek veri kullanılır. |
| 16 | Erişilebilirlik ve responsive tasarım | 3 breakpoint, etiketler, keyboard odak görünümü, dialoglar, boş/hata durumları | Yönetilen preview sunucusu ilk açılışta 503 verdi; browser QA tam doğrulanamadı. |
| 17 | Teslim paketini ve kaydı oluştur | README, AGENTS, bu günlük, testler, rapor, demo çekim planı, Git geçmişi | Kaynak değişiklikleri inceleme için küçük mantıksal commitlere ayrıldı. Öğrenci katkısı olarak sunulmaz. |
| 18 | Üretim çıktısının linklerini ve gerçek HTTP API rotalarını denetle | 218 statik HTML, 13.427 dahili bağlantı hedefi, Express HTTP/CORS testi | 9 test geçti, 0 çözümlenemeyen dosya hedefi. Yönetilen tarayıcı interaktif önizlemesi erişilemedi. |

## 19–20 Aralık 2026 • Yerel uygulama ve doğrulama

İstemler anlamları korunarak özetlendi. ChatGPT ve Codex öneri ve kod sağladı. Öğrenci değişiklikleri Windows üzerinde uyguladı, çıktıları kontrol etti ve GitHub Desktop ile yerel commit oluşturdu.

| No | İstem veya sorun | Ajan katkısı | Yerel kontrol ve sonuç |
|---|---|---|---|
| 19 | Firebase’de kullanıcı görünmüyor | Yapılandırma alanlarının doluluğunu kontrol eden geçici günlükler | Eksik alanlar dolduruldu. Üyelik ve sipariş kaydı doğrulandı. Günlükler kaldırıldı. |
| 20 | Sayfa değişince açık panelleri kapat | app.vue içinde rota değişimini izleyip ui.close() çağırma | Değişiklik ayrı commit ile kaydedildi. |
| 21 | Misafir sepetindeki kuponu girişte koru | Sepet birleştirmede kupon kodunu aktarma | Kod farkı incelendi. Kupon aktarımı için ayrı otomatik test eklenmedi. |
| 22 | Ürün görselleri tekrar ediyor | ImageGen ile görsel üretimi ve ürün koduyla eşleştirme | 120 görsel ve 6 Vue dosyası kopyalandı. Kullanıcı değişikliği tarayıcıda doğruladı. |
| 23 | Temiz kurulumda site açılıyor mu | Bağımlılıkları ve .env dosyasını dışarıda bırakan kopyalama adımları | Ayrı klasörde kurulum yapıldı ve ana sayfa açıldı. |
| 24 | npm audit uyarılarını incele | Zorlamasız npm audit fix önerisi | Bulgu sayısı 20’den 21’e çıktı. Tip kontrolü başarısız oldu. Bu işlem güvenlik sorunlarını çözmedi. |
| 25 | TS2321 hatasını gider | Katalog isteğinde ofetch ve açık yanıt tipi | Öğrenci dosyayı değiştirdi. Testler, tip kontrolü, build, generate ve bağlantı taraması geçti. |


## 21 Aralık 2026 · Kategori ve vitrin güncellemesi

- İstek — Referanstaki her başlık kendi seçeneklerini açsın. Özellikle erkek ürünlerine erişim düzelsin. Sunumda kod ile arayüz birlikte gösterilsin.
- ChatGPT ve Codex — Gönderilen ZIP üzerinde menü, ürün sorguları, kategori sayfaları, vitrin ve demo teslimat seçenekleri güncellendi. Mevcut ürün kodları korundu. ImageGen ile iki kampanya görseli ve 16 yeni ürün görseli oluşturuldu.
- Kontrol — İlk sayfa üretiminde yılbaşı alanının tekrarı görüldü ve giderildi. Alt bağlantıların veri döndürmesi katalog sorgularıyla kontrol edildi. Güncel sürümde tarayıcı etkileşimleri ve gerçek Firebase bağlantısı ayrıca doğrulanmadı.

## 22 Aralık 2026 · Son kaynak incelemesi

- İstek — Video kaydından önce proje eksiklerini gidermek. Gönderim kullanıcıya bırakıldı.
- Codex — Yılbaşı ve Geometri alt menüleri, mobil arama önerileri, filtre kapsamı, hesap menüsü, misafir verilerinin aktarımı, ödeme yönlendirmesi ve form doğrulaması güncellendi.
- Doğrulama — Yerel Pinia denemesinde kupon, misafir favorileri ve hesap değişimi kontrol edildi. Üretim sunucusunda menü ve ürün rotaları sorgulandı. Bu kontroller canlı Firebase yazımını veya tarayıcıdaki görsel düzeni doğrulamaz.
