# Web Programlama Dönem Projesi — Lunera
**Referans:** Atasay (atasay.com) · **Tür:** E-ticaret ön yüzü · **Tarih:** 19.12.2026

## Amaç ve sonuç
Proje, mücevher alışverişi senaryosunu; kategori, arama, detay, favoriler, sepet, üyelik, sipariş ve müşteri hizmetleri ekranlarıyla modellemek için geliştirilmiştir. Referans sitenin ana menüsü, alt menüleri ve footer bağlantılarından hareketle özgün Lunera marka kimliği tasarlanmıştır. Gerçek markanın logosu, metinleri ve ürün fotoğrafları kopyalanmamıştır. Ürünler, fiyatlar, mağazalar, yorumlar ve ödeme işlemleri tamamen örnektir.

## Mimari ve güçlükler
Nuxt 3 sayfa tabanlı rotalar, dört layout, Atomic Design bileşenleri, Vue 3 Composition API, strict TypeScript, Pinia ve Express katalog API katmanları oluşturulmuştur. SEO gerektiren dinamik sayfalar SSR, sabit bilgilendirme sayfaları SSG, kullanıcıya özel sepet, ödeme ve hesap sayfaları CSR olarak tasarlanmıştır. Katalog 120 ürün, 12 kategori ve 8 örnek marka içerir. Firebase Authentication/Firestore bağlantısı çevre değişkenleri ile etkinleşir; kimlik bilgisi olmadığında demo modunda yerel depolama kullanılır. UID tabanlı erişim kuralları hazırlanmıştır.

En büyük güçlükler farklı render stratejileri, yerel durumun SSR hidrasyonunda güvenli kullanımı, sepetin üye hesabına taşınması ve kurulumu basitleştirmektir. Nuxt'un üretim sırasında kök payload anahtarında hata vermesi payload extraction kapatılarak, hatalı form doğrulayıcı importları açık importla ve Vue kapanış etiketi sorunu kaynak düzeltmesiyle giderilmiştir.

## Yapay zekanın katkısı ve sınırlamalar
ChatGPT/Codex ajanı gereksinimleri okudu, sayfa envanteri hazırladı, kaynak kodu yazdı, özgün mücevher görsellerini üretti, otomatik test oluşturdu ve derleme sorunlarını düzeltti. Ajanın her gerçek site bağlantısını ve tüm özel ekranları eksiksiz gözlemlediği iddia edilmez; canlı katalog sürekli değişmektedir. Gerçek Firebase projesi sağlanmadığından bulut entegrasyonu ve tarayıcıdaki tüm etkileşimler teslim öncesinde öğrenci tarafından ayrıca denenmelidir. Agentic coding günlüğü gerçek oturum adımlarını içerir; öğrencinin yaptığı katkılar ayrıca kaydedilmelidir.

## Son kontrol
Öğrenci npm install + npm start ile uygulamayı açmalı, demo kullanıcıyla arama → detay → sepet → adres → ödeme → sipariş akışını doğrulamalı ve demo videosunu kaydetmelidir. Kendi Firebase projesini tanımlamalı, GitHub/GitLab'da bir özel repo oluşturup öğretim üyesine erişim sağlamalı ve sözlü savunmada mimariyi açıklayabilmelidir.
