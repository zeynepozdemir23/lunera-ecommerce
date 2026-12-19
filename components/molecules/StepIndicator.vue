<script setup lang="ts">defineProps<{step:number}>();const labels=['Adres','Teslimat','Ödeme','Onay']</script>
<template><ol class="steps"><li v-for="(label,i) in labels" :key="label" :class="{'active':i+1===step,'complete':i+1<step}"><span>{{i+1<step?'✓':i+1}}</span>{{label}}</li></ol></template>
