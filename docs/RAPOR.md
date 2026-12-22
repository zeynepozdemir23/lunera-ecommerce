# Lunera • Mücevher mağazası

## Amaç ve kapsam
Atasay’ı seçmemin nedeni, bir yüzüğün aramadan siparişe kadar izlediği yolun filtreleme, ölçü seçimi, favoriler ve sepet yönetimini bir arada gerektirmesiydi. Lunera’da bu akışı kurgusal bir marka, 136 örnek ürün, 12 kategori ve 8 markayla uyguladım. Ödeme ve kargo adımları simülasyon olarak çalışıyor.

## Mimari kararlar
Nuxt 3 ve Vue 3 ile 37 sayfayı dört yerleşim altında düzenledim. Ürün ve kategori içeriğini ilk istekte sunucuda oluşturdum. Sabit bilgi sayfalarını derleme sırasında ürettim. Sepet ve hesap ekranlarında kullanıcıya özel verileri tarayıcıda yükledim. Pinia ile sepet, favoriler ve oturum durumunu bileşenler arasında paylaştım. Katalog için Express ve JSON, üyelik ve kişisel kayıtlar için Firebase Authentication ile Firestore kullandım.

## Karşılaşılan sorunlar ve çözümler
Üyelik ekranı açıldığı hâlde ilk denemede Firebase’de kullanıcı görünmedi. Kontrol mesajları iki yapılandırma alanının boş kaldığını gösterdi. Ayarları tamamladıktan sonra test üyeliğini Authentication panelinde, demo siparişini de Firestore’da aynı sipariş numarasıyla doğruladım. Ardından geçici kontrol mesajlarını kaldırdım.

İlk katalogda aynı görsel farklı ürünlerde tekrar ediyordu. Ürün kodunu görsel dosyasına bağlayarak 136 ayrı görsel kullandım. Bağımlılık güncellemesinden sonra TypeScript, katalog isteğinin tipini çözemedi. Express isteğinde ofetch kullanıp yanıt tipini açıkça belirttikten sonra tip kontrolü ve derleme geçti.

Erkek ürünlerine ulaşmayı zorlaştıran ortak menü yerine her başlık için ayrı seçenekler tanımlandı. 16 yeni ürün eklendi. Arama, ürün kodunu ve farklı sıradaki sözcükleri de eşleştiriyor.

## Yapay zekânın katkısı ve sınırları
ChatGPT ve Codex, bileşen yapısını planlamaya, kod ve test üretmeye, hata çıktılarını yorumlamaya yardımcı oldu. ImageGen ile temsili ürün görselleri üretildi. İlk çözümdeki görsel tekrarını ekranları incelerken fark ettim. Otomatik testler gerçek Firebase kaydını doğrulamadığı için kullanıcı ve sipariş kayıtlarını ayrıca kontrol ettim.

## Sonuç ve kalan işler
10 otomatik kontrol geçti. 234 HTML sayfası, 14718 bağlantı, 0 çözümlenemeyen dahili hedef. Her üründe tek görsel var. Referans sitenin tüm ekranlarıyla eşleşme ve kullanıcılar arası erişim engeli henüz doğrulanmadı. Son bağımlılık taramasında 14 orta ve 7 yüksek seviyeli bulgu kaldı.
