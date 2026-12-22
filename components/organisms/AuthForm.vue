<script setup lang="ts">
import { required } from "~/composables/useFormValidation";

const props=defineProps<{mode:'login'|'register'|'reset';modal?:boolean}>()
const auth=useAuthStore(),ui=useUiStore(),route=useRoute()
const app=useNuxtApp()
const submitting=ref(false)
const checkout=computed(()=>route.query.next==='/odeme')
const form=reactive({name:'',email:'',password:'',confirm:''}),accept=ref(false),message=ref(''),failed=ref(false)
const {errors,validate}=useFormValidation()
async function submit(){message.value='';failed.value=false
 const rules:Record<string,(v:string)=>string|undefined>={email:emailRule}
 if(props.mode!=='reset')rules.password=passwordRule
 if(props.mode==='register'){rules.name=required;rules.confirm=v=>v===form.password?undefined:'Şifreler aynı olmalıdır.'}
 if(!validate(form,rules))return
 if(props.mode==='register'&&!accept.value){message.value='Lütfen kullanım koşullarını kabul edin.';failed.value=true;return}
 if(submitting.value)return
 submitting.value=true
 try{if(props.mode==='reset'){const sent=await auth.reset(form.email);message.value=sent?'Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.':'Demo modunda e-posta gönderilmez. Demo giriş bilgileri: demo@lunera.test / Demo1234';return}
 if(props.mode==='register')await auth.register(form.name,form.email,form.password);else await auth.login(form.email,form.password)
 await app.$waitForAccount()
 ui.close();ui.notify('Hoş geldiniz, '+auth.user?.name);const next=typeof route.query.next==='string'&&route.query.next.startsWith('/')&&!route.query.next.startsWith('//')?route.query.next:'/hesabim';await navigateTo(next)
  }catch(e){
   failed.value=true
   message.value=e instanceof Error?e.message:'İşlem tamamlanamadı.'
 }finally{ submitting.value=false }
}
function fillDemo(){form.email='demo@lunera.test';form.password='Demo1234'}
</script>
<template><form class="auth-form" @submit.prevent="submit"><h1>{{mode==='login'?'Hoş geldiniz':mode==='register'?'Hesap oluşturun':'Şifrenizi sıfırlayın'}}</h1><p class="muted">{{mode==='login'?'Alışverişinizi kişiselleştirmek için giriş yapın.':mode==='register'?'Lunera deneyimine katılın.':'E-posta adresinizi girin.'}}</p><FormField v-if="mode==='register'" v-model="form.name" label="Ad Soyad" :error="errors.name"/><FormField v-model="form.email" label="E-posta" type="email" :error="errors.email" autocomplete="email"/><FormField v-if="mode!=='reset'" v-model="form.password" label="Şifre" type="password" :error="errors.password" autocomplete="current-password"/><FormField v-if="mode==='register'" v-model="form.confirm" label="Şifre tekrar" type="password" :error="errors.confirm"/><BaseCheckbox v-if="mode==='register'" v-model="accept"><NuxtLink to="/kullanim-kosullari" class="text-link">Kullanım koşullarını</NuxtLink> kabul ediyorum.</BaseCheckbox><p v-if="message" :class="failed?'field-error':'success-text'" role="status">{{message}}</p><TextLink v-if="mode==='login'" to="/sifre-sifirlama">Şifremi unuttum</TextLink><BaseButton type="submit" :disabled="auth.busy||submitting" class="full">{{mode==='login'?'Giriş yap':mode==='register'?'Kayıt ol':'Sıfırlama bağlantısı gönder'}}</BaseButton><button v-if="mode==='login'&&!app.$firebase" type="button" class="btn btn-outline full" @click="fillDemo">Demo bilgilerini doldur</button><p v-if="mode==='login'">Hesabınız yok mu? <TextLink :to="checkout?'/kayit?next=/odeme':'/kayit'">Üye olun</TextLink></p><p v-else><TextLink :to="checkout?'/giris?next=/odeme':'/giris'">Girişe dön</TextLink></p></form></template>
