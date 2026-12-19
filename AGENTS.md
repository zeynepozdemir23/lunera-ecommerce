# Lunera — kodlama ajanı kuralları

## Yığın ve çalışma düzeni
- Nuxt 3, Vue 3 Composition API, `<script setup lang="ts">`, TypeScript strict.
- Katalog: Express + yerel JSON; kullanıcıya özgü veriler Firebase Auth ve Firestore.
- Pinia ile state, Nuxt pages/ ile yönlendirme, routeRules ile SSR/SSG/CSR.
- Her büyük özellik için önce kapsam ve veri akışı planlanır. Sonra küçük anlamlı değişiklikler uygulanır.
- Mevcut bağımlılıkları ve resmi API'leri kontrol et, uydurma paket veya Firebase çağrısı ekleme.

## Atomic Design
- atoms: tek sorumlu, store/API yok. molecules: atomlar, tipli props/emit, store yok.
- organisms: kendi ekranını oluşturur, composable ve store kullanabilir.
- layouts: iskelet ve slot. pages: rota, veri çekme, organism birleştirme.
- Alt katman üst katmanı içe aktaramaz. Tekrarlayan mantık composables/ ve utils/ altında olmalı.
- Dosya ve bileşen adları PascalCase (Vue components), store ve composable camelCase, rota slug küçük harf/kebab-case.
- Tipleri types/index.ts altında tut; açık any kullanma; API yanıtı ApiResponse<T> ile tiplenir.

## Güvenlik ve etik
- Referans sitenin gerçek API'sine otomatik istek veya scraping yapılmaz.
- Atasay logosu, ürün görselleri, metinleri ve ayırt edici arayüzü aynen kopyalanmaz. Lunera özgün, kurgusal marka.
- Gerçek kart/ödeme/kargo, kişisel veri, API anahtarı veya .env commit edilmez.
- Demo kart dışında kart numarası kabul etme; Firestore erişimi yalnızca oturum kullanıcısının UID belgesine.
- Firebase ayarları yoksa açıkça demo yerel modu; gerçek e-posta gönderildiğini iddia etme.

## Doğrulama
- Değişiklik sonrası npm run typecheck, npm test, npm run build, npm run generate.
- URL, filtre, sepet, giriş, checkout, sipariş, hata durumlarını gerçek test et. SSR'de hydration kontrolü.
- Test edilmeyen şeyi test edildi diye yazma. README ve AI-LOG güncelle.
- Commitler küçük, anlamlı ve actual source değişiklikleri üzerine; sahte tarih/kullanıcı/boş commit oluşturma.
