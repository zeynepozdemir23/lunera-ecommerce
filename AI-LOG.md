# Yapay zeka / agentic coding kullanım günlüğü
Tarih: 19 Aralık 2026. Araç: ChatGPT/Codex agentic coding, terminal, Vue derleyicisi, ImageGen ve tarayıcı. Kayıtlar aynı geliştirme oturumunda gerçekleşen ajan çalışmasını yansıtır. Öğrencinin kişisel yaptığı değişiklikler eklenmemiştir.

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
