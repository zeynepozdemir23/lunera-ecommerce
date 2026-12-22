<script setup lang="ts">import {accountLinks} from '~/utils/navigation';const auth=useAuthStore();async function logout(){await auth.logout();await navigateTo('/')}</script>
<template>
<aside class="account-side">
<h2>Hesabım</h2>
<p class="muted">{{auth.user?.name}}</p>
<NuxtLink v-for="link in accountLinks" :key="link[0]" :to="link[0]" exact-active-class="active">{{link[1]}}</NuxtLink>
<button class="text-link" @click="logout">Çıkış yap</button>
</aside>
</template>
