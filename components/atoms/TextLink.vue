<script setup lang="ts">defineProps<{to:string}>()</script>
<template><NuxtLink :to="to" class="text-link"><slot/></NuxtLink></template>
