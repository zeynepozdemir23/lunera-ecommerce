<script setup lang="ts">
import type {NuxtError} from '#app'
defineProps<{error:NuxtError}>()
</script>
<template><main class="errorpage"><NuxtLink class="brand" to="/">LUNERA</NuxtLink><div class="large-number">{{error.statusCode||500}}</div><h1>{{error.statusCode===404?'Aradığınız sayfa bulunamadı.':'Bir sorun oluştu.'}}</h1><p>Alışverişe kaldığınız yerden devam edebilirsiniz.</p><button class="btn" @click="clearError({redirect:'/'})">Ana sayfaya dön</button></main></template>
