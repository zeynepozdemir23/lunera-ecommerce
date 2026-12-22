# ✧ LUNERA — Mücevher E-Ticaret Eğitim Projesi

Referans olarak [Atasay](https://www.atasay.com/) seçildi. Malzeme ve ayar filtreleri, yüzük ölçüsü seçimi ve çok adımlı ödeme aynı projede farklı kullanıcı etkileşimlerini inceleme olanağı sağlıyor. Lunera, eğitim amaçlı kurgusal bir mağazadır. Gerçek ödeme alınmaz.

## Hızlı kurulum (Windows, macOS veya Linux)

Node.js 22.12+ (Node 24 LTS önerilir), npm ve Git kurulu olmalıdır.

1. Depoyu klonlayın veya ZIP dosyasını ayıklayın. Proje klasörünü VS Code ile açın.
2. Proje kökünde terminal açın:
   ```bash
   npm install
   npm start
   ```
3. Tarayıcıda http://localhost:3000 adresini açın. Express API http://localhost:3001/api adresinde çalışır.
4. İki terminal kullanmak isterseniz: birinde `npm run api`, diğerinde `npm run dev`.
5. Durdurmak için Ctrl+C.

### Yerel demo bilgileri
- Kullanıcı: `demo@lunera.test`
- Şifre: `Demo1234`
- İlk demo oturumunda örnek adres ve sipariş bulunur.
- Kupon: `LUNERA10` (%10).
- Test ödemesi: **Demo kartı doldur** düğmesi. işlem simülasyondur. Gerçek kart veya kişisel veri kullanmayın.
- Sertifika sorgusu: `LUN-0001`.
- Yerel demo hesabı tarayıcı depolamasında saklanır. gerçek güvenli üretim kimlik sistemi değildir.

## Firebase (zorunlu bulut entegrasyonunu denemek için)
1. Firebase Console'da kendi proje hesabınızla yeni proje açın. Web uygulaması ekleyin.
2. Authentication → Sign-in method → Email/Password etkinleştirin.
3. Cloud Firestore oluşturun, Rules sekmesinde `firestore.rules` içeriğini yayımlayın.
4. `.env.example` dosyasını `.env` olarak kopyalayın. Firebase'in Web yapılandırma alanlarını NUXT_PUBLIC_FIREBASE_* değişkenlerine yazın. Gizli servis hesabı veya private key kullanmayın.
5. `npm start` yeniden çalıştırın. Firebase yapılandırması tamamlanınca web uygulamasındaki kayıt formuyla bir test üyeliği oluşturun. İlk demo kullanıcı sadece yerel mod içindir. Bulut için test hesabını Firebase'de oluşturun ve örnek sipariş verin.
6. Bulut modunda users, carts, favorites, addresses, orders, reviews koleksiyonlarının UID belgeleri oluşturulur. Her kullanıcı yalnızca kendi UID kaydını okuyup yazabilir. Yorumlar kişiye özel koleksiyonda durur. katalogda yalnızca kişinin kendi yorumları + örnek yorumlar gösterilir.

## Klasörler
```text
components/atoms/       15 atom
components/molecules/   13 molecule
components/organisms/   15 organism
layouts/                4 template
pages/                  37 Vue rota dosyası
stores/                 6 Pinia store
composables/            7 işlev
middleware/             auth, guest, cart-not-empty
types/                  merkezi TypeScript tipleri
utils/                  format, navigasyon, katalog erişimi
plugins/                firebase.client.ts
server-api/             Express + JSON veri
server/api/catalog/     aynı origin katalog proxy/fallback
public/images/          Ana görsel, kategori atlası ve ürün görselleri
tests/                  katalog ve kaynak doğrulaması
docs/                   rapor ve demo videosu çekim planı
```

## Sayfa ve render tablosu
| Render | Sayfalar (Nuxt pages/) | Neden |
|---|---|---|
| SSR | /, /kategori/[slug], /arama, /urun/[id], /marka/[slug], /koleksiyon/[slug], /kampanyalar, /hediye/[slug], /koleksiyonlar, /hediyeler, /markalar, /katalog, /magazalar, /blog, /blog/[slug], /sertifika, /siparis-takibi, /bilgi/[slug] | SEO ve güncel katalog. bilgi dinamik slug ile paylaşılır |
| SSG | /hakkimizda, /sss, /iletisim, /gizlilik, /iade, /kullanim-kosullari, /site-haritasi | Sabit sayfa iskeleti önceden HTML'e üretilir. iletişim formu istemcide çalışır |
| CSR | /sepet, /odeme, /siparis-onayi, /giris, /kayit, /sifre-sifirlama, /favoriler, /hesabim, /hesabim/adresler, /hesabim/siparisler, /hesabim/siparisler/[id], /hesabim/yorumlar | Kullanıcıya özel kayıtlar |
| Sistem | error.vue | 404 ve genel hata ekranı |

Tüm 136 ürün, 12 kategori, altın/pırlanta malzeme seçkileri, hediye günleri, 8 marka ve 8 koleksiyon dinamik rotalarla erişilebilir. Alt kategoriler URL'deki design ve material sorgularıyla çalışır. Footer bilgi sayfaları ayrı slug içerikleriyle açılır. Site haritası tüm başlıca bağlantıları listeler.

## API
Express GET uçları. yanıt `{data, total?, page?, pages?, message?}`.
- /api/health
- /api/products (q, category, design, material, brand, color, karat, collection, gift, min, max, sameDay, sale, sort, page, limit)
- /api/products/:id
- /api/products/:id/related
- /api/products/:id/reviews
- /api/categories ve /api/categories/:slug
- /api/brands ve /api/brands/:slug
- /api/collections ve /api/collections/:slug
- /api/campaigns ve /api/campaigns/:slug
- /api/banners
- /api/search (q, filtre, sıralama, sayfalama)
- /api/suggestions
- /api/featured
- /api/filters
- /api/locations

Web uygulaması /api/catalog/ aracılığıyla Express'e ulaşır. Express devre dışıyken üretim ve önizleme için aynı yerel katalog fonksiyonu yedek olarak çalışır. 234 HTML rotası ve 136 ürün detay sayfası üretilir. Statik çıktı da katalog filtrelerine örnek veriyle erişebilir. Gerçek SSR için `npm run build` + Node sunucusu kullanılmalıdır.

## Doğrulama
```bash
npm run typecheck
npm test
npm run build
npm run generate
npm run audit:links
```
Üretim sunucusu: build sonrası `node .output/server/index.mjs` (önce API'yi başlatın). Generate çıktısı `.output/public`. static sunucuda SPA fallback yapılandırması gerekir.

## Doğrulama kapsamı

[Son test sonuçları](docs/TEST-SONUCLARI.md) · [Proje raporu](docs/RAPOR.md) · [Yapay zekâ kullanım günlüğü](AI-LOG.md) · [Sayfa envanteri](docs/SAYFA-ENVANTERI.md)

Windows üzerinde test üyeliği Firebase Authentication panelinde, demo siparişi Firestore içinde doğrulandı. Yerel yapılandırmayı içeren .env dosyası depoya eklenmez. Bu dosya olmadan proje yerel demo modunda çalışır.

## Bilinen sınırlamalar

- Referans sitenin tüm ekranlarıyla birebir eşleşme doğrulanmadı. Her ürün kodu için public/images/lunera-v2 altında bir WebP bulunur. Yakınlaştırma aynı görseli kullanır. Kategori kutuları ortak atlası kullanır.
- Ödeme, stok, kargo, sertifika ve iletişim formu örnek akışlardır. Firebase modunda parola sıfırlama e-posta gönderebilir.
- Son npm taramasında 14 orta ve 7 yüksek seviyeli bulgu kaldı. Geliştirme sunucusunu yalnızca güvenilir ağda çalıştırın. Proje herkese açık kullanıma yönelik değildir.
- Üretim sırasında büyük JavaScript parçaları ve Nitro cache-driver.js için uyarı görüldü. Son paket değişikliklerinden sonra temiz kurulum tekrar edilmeli.

### Hızlı statik önizleme
Generate sonrası `npm run preview:static` ile http://localhost:4173. Ayrı statik demo arşivi varsa onu çıkarıp `node serve.mjs public` çalıştırın. paket kurulumu gerekmez. Statik demo Express/Firebase sunucu işlevlerini canlı kullanmaz. teslim için Nuxt kaynak arşivini kullanın.


## 21 Aralık · Kış vitrini

Masaüstünde açılır menü, mobilde genişletilebilir kategori listesi kullanılır. Menü verileri utils/shopMenu.ts dosyasındadır. Monte Zincir ve Geometri, Lunera'nın özgün koleksiyonlarıdır. Ürün görselleri ve sezon görselleri yapay zekâyla üretilmiştir. Ürün galerisi aynı fotoğrafın üç farklı görünümünü sunar. Önceden kaydedilmiş sepet ve siparişlerde eski ürün adları görünebilir.

[Video çekim sırası](docs/DEMO-VIDEO-PLANI.md)

## 22 Aralık · Menü ve hesap akışı

On ana başlığın her birinde alt seçenekler bulunur. Yılbaşı ve Geometri bağlantıları ürün türünü ilgili hediye veya koleksiyon filtresiyle birleştirir. Mobil ve masaüstü aramaları aynı öneri sorgusunu kullanır. Hesap yerleşimi menüyü AccountSidebar bileşenine bırakır. Ödeme sırasında giriş veya üyelik tamamlandığında hesap verileri yüklendikten sonra ödeme adımına dönülür. Demo bilgilerini doldurma düğmesi yalnızca yerel modda görünür.
