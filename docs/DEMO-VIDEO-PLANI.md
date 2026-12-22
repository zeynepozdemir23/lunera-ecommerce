# Lunera · 4 dakika 40 saniyelik çekim planı

Çekimden önce Lunera ve Atasay’ı yan yana aç. VS Code’da aşağıdaki dosyaları sekmelerde hazır tut. Gizli yapılandırmayı ve kişisel bilgileri ekrana getirme. Önceden açtığın test hesabını kullan. Demo kartı doldur düğmesi dışında ödeme bilgisi girme.

| Süre | Ekranda göster | Kodda göster ve anlat |
| --- | --- | --- |
| 0.00–0.35 | İki sitenin üst menüsünü, yılbaşı görsellerini ve Erkek menüsünü karşılaştır. | Lunera’nın özgün görselleri ve koleksiyon adlarını kullandığını anlat. |
| 0.35–1.10 | Erkek → Gümüş Erkek Yüzük seç. | utils/shopMenu.ts içindeki erkek seçenekleri, components/organisms/SiteHeader.vue ve mobil GlobalOverlays.vue içinde aynı listeden geliyor. stores/catalog.ts içindeki load metodu koleksiyonları alıyor. layouts/default.vue başlığı sayfaya ekliyor. |
| 1.10–1.50 | Aramaya erkek yüzük yaz. Fiyatı artan sırala, bir ürüne gir. | components/molecules/SearchBar.vue aramayı emit ile gönderiyor. SiteHeader.vue arama sayfasına gidiyor. pages/arama.vue, CatalogListing.vue üzerinden sonuçları gösteriyor. server-api/catalog.ts içinde queryProducts kelimeleri eşliyor. |
| 1.50–2.25 | Ürünü büyüt, ölçü seç, favoriye ve sepete ekle. | components/organisms/ProductDetail.vue içinde useFavoritesStore ve useCart çağrılarını göster. composables/useCart.ts sepeti güncelleyip çekmeceyi açıyor. |
| 2.25–3.05 | Sepette adedi değiştir, LUNERA10 uygula. | stores/cart.ts içinde items, update ve total değerlerini göster. components/molecules/CartLine.vue miktarı üst bileşene iletiyor. pages/sepet.vue bu olayı cart.update ile bağlıyor. Aynı molekül mini sepette de kullanılıyor. |
| 3.05–4.00 | Test hesabında teslimat adresi, kargo, demo ödeme, onay ve sipariş detayını göster. | layouts/checkout.vue, pages/odeme/index.vue içindeki finish ve stores/account.ts içindeki saveOrder bağlantısını göster. plugins/firebase.client.ts yapılandırmaya göre yerel kayıt veya Firestore kullanıyor. |
| 4.00–4.40 | Mobil menüde Çocuk bölümünü ve filtre çekmecesini göster. | Örnek olarak AI-LOG.md içinde boş kategori sorununun nasıl tespit edildiğini ve hangi değişikliği kendin doğruladığını anlat. |

Kayıttan önce anlatımı kendi cümlelerinle prova et. Terminal testlerini videoya ekleme zorunluluğu yok. Firebase açıkken yalnızca Firebase’de kayıtlı bir test hesabını kullan.
