<script setup lang="ts">const route=useRoute();const q=computed(()=>String(route.query.q||''));const title=computed(()=>q.value?'“'+q.value+'” için sonuçlar':'Tüm arama sonuçları');usePageSeo(title)</script>
<template><CatalogListing :key="q" :title="title" :initial="{q}"/></template>
