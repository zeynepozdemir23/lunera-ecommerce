# ✧ LUNERA — Mücevher E-Ticaret Eğitim Projesi

Atasay (https://www.atasay.com/) referansının katalog, filtre, sepet, hesap ve bilgi ekranlarından esinlenilmiş, özgün mücevher mağazası. Atasay ile resmî bağlantısı yoktur; gerçek alışveriş yapılmaz. Görsel kimliği, metni, ürünleri ve fiyatları kurgusaldır.

## Hızlı kurulum (Windows, macOS veya Linux)

Node.js 22.12+ (Node 24 LTS önerilir), npm ve Git kurulu olmalıdır.

1. ZIP'i bir klasöre çıkarın ve VS Code ile açın.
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
- Test ödemesi: **Demo kartı doldur** düğmesi; işlem simülasyondur. Gerçek kart veya kişisel veri kullanmayın.
- Sertifika sorgusu: `LUN-0001`.
- Yerel demo hesabı tarayıcı depolamasında saklanır; gerçek güvenli üretim kimlik sistemi değildir.

## Firebase (zorunlu bulut entegrasyonunu denemek için)
1. Firebase Console'da kendi proje hesabınızla yeni proje açın; Web uygulaması ekleyin.
2. Authentication → Sign-in method → Email/Password etkinleştirin.
3. Cloud Firestore oluşturun, Rules sekmesinde `firestore.rules` içeriğini yayımlayın.
4. `.env.example` dosyasını `.env` olarak kopyalayın. Firebase'in Web yapılandırma alanlarını NUXT_PUBLIC_FIREBASE_* değişkenlerine yazın. Gizli servis hesabı veya private key kullanmayın.
5. `npm start` yeniden çalıştırın. Firebase yapılandırması tamamlanınca web uygulamasındaki kayıt formuyla bir test üyeliği oluşturun. İlk demo kullanıcı sadece yerel mod içindir. Bulut için test hesabını Firebase'de oluşturun ve örnek sipariş verin.
6. Bulut modunda users, carts, favorites, addresses, orders, reviews koleksiyonlarının UID belgeleri oluşturulur. Her kullanıcı yalnızca kendi UID kaydını okuyup yazabilir. Yorumlar kişiye özel koleksiyonda durur; katalogda yalnızca kişinin kendi yorumları + örnek yorumlar gösterilir.

## Klasörler
```text
components/atoms/       15 atom
components/molecules/   13 molecule
components/organisms/   14 organism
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
public/images/          ImageGen özgün hero ve ürün atlası
tests/                  katalog ve kaynak doğrulaması
docs/                   rapor ve demo videosu çekim planı
```

## Sayfa ve render tablosu
| Render | Sayfalar (Nuxt pages/) | Neden |
|---|---|---|
| SSR | /, /kategori/[slug], /arama, /urun/[id], /marka/[slug], /koleksiyon/[slug], /kampanyalar, /hediye/[slug], /koleksiyonlar, /hediyeler, /markalar, /katalog, /magazalar, /blog, /blog/[slug], /sertifika, /siparis-takibi, /bilgi/[slug] | SEO ve güncel katalog; bilgi dinamik slug ile paylaşılır |
| SSG | /hakkimizda, /sss, /iletisim, /gizlilik, /iade, /kullanim-kosullari, /site-haritasi | Sabit sayfa iskeleti önceden HTML'e üretilir; iletişim formu istemcide çalışır |
| CSR | /sepet, /odeme, /siparis-onayi, /giris, /kayit, /sifre-sifirlama, /favoriler, /hesabim, /hesabim/adresler, /hesabim/siparisler, /hesabim/siparisler/[id], /hesabim/yorumlar | Kullanıcıya özel kayıtlar |
| Sistem | error.vue | 404 ve genel hata ekranı |

Tüm 120 ürün, 12 kategori, altın/pırlanta malzeme seçkileri, hediye günleri, 8 marka ve 8 koleksiyon dinamik rotalarla erişilebilir. Alt kategoriler URL'deki design ve material sorgularıyla çalışır. Footer bilgi sayfaları ayrı slug içerikleriyle açılır. Site haritası tüm başlıca bağlantıları listeler.

## API
Express GET uçları; yanıt `{data, total?, page?, pages?, message?}`.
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

Web uygulaması /api/catalog/ aracılığıyla Express'e ulaşır. Express devre dışıyken üretim ve önizleme için aynı yerel katalog fonksiyonu yedek olarak çalışır. 218 HTML rotası ve 120 ürün detay sayfası üretilir; statik çıktı da katalog filtrelerine örnek veriyle erişebilir; gerçek SSR için `npm run build` + Node sunucusu kullanılmalıdır.

## Doğrulama
```bash
npm run typecheck
npm test
npm run build
npm run generate
npm run audit:links
```
Üretim sunucusu: build sonrası `node .output/server/index.mjs` (önce API'yi başlatın). Generate çıktısı `.output/public`; static sunucuda SPA fallback yapılandırması gerekir.

## Git teslimi
ZIP içinde Git geçmişi bulunur. Ajanın gerçek kaynak değişiklikleri inceleme kolaylığı için mantıksal dosya/özellik commitlerine ayrılmıştır. Üye katkısı veya farklı günlere yayılmış çalışma iddiası değildir.
```bash
git log --oneline
git status
git remote add origin https://github.com/KULLANICI/REPO.git
git push -u origin main
```
GitHub/GitLab'da özel repo açıp öğretim üyesine erişim verin. Siteyi ticari veya herkese açık şekilde yayınlamayın.

## Bilinen sınırlamalar
- Atasay'ın her canlı veya kimlik gerektiren sayfasının birebir kopyası değildir; referans ana menüsü/altın menüsü/footer'ı ve PDF'nin çekirdek kapsamı esas alınmıştır.
- Ürün dizisi ve ürün görselleri kurgusaldır; 12 görsel atlası farklı ürün örneklerinde tekrar kullanılır. Galeri yakınlaştırması aynı örnek görseli farklı ölçeklerde gösterir.
- Firebase projesi/anahtarları verilmedi; gerçek bulut akışı henüz canlı Firebase ile doğrulanmamıştır. Demo giriş ve yerel kayıtlar Firebase'siz çalışmak üzere hazırlanmıştır.
- Ödeme/kargo/sertifika/e-posta simülasyondur. Ürün stoku simüledir. Gerçek işlem yok.
- Yönetilen tarayıcı önizlemesinde ilk deneme 503 verdi; tüm UI akış ve breakpoint'ler gerçek tarayıcıda doğrulanmadan teslim edilmemelidir.
- Demo video çekim planı vardır, gerçek ekran kaydı henüz hazırlanmadı. GitHub'a aktarım ve öğretim üyesi paylaşımı öğrenci hesabından gerekir.
- Öğrencinin savunma öncesi kodu incelemesi ve kendi düzenlemelerini AI-LOG'a kaydetmesi gereklidir.

### Hızlı statik önizleme
Generate sonrası `npm run preview:static` ile http://localhost:4173. Ayrı statik demo arşivi varsa onu çıkarıp `node serve.mjs public` çalıştırın; paket kurulumu gerekmez. Statik demo Express/Firebase sunucu işlevlerini canlı kullanmaz; teslim için Nuxt kaynak arşivini kullanın.
