<script setup lang="ts">
import { required } from "~/composables/useFormValidation";
definePageMeta({layout:'account',middleware:'auth'});usePageSeo('Profilim');const auth=useAuthStore(),ui=useUiStore();const name=ref(auth.user?.name||'');const {errors,validate}=useFormValidation();async function save(){if(validate({name:name.value},{name:required})){await auth.rename(name.value);ui.notify('Profil güncellendi.')}}</script>
<template><h1>Profilim</h1><p class="muted">Hesap bilgilerinizi düzenleyin.</p><form class="panel account-form" @submit.prevent="save"><FormField v-model="name" label="Ad Soyad" :error="errors.name"/><label class="field">E-posta<input class="input" :value="auth.user?.email" disabled></label><BaseButton type="submit">Bilgileri güncelle</BaseButton></form></template>
