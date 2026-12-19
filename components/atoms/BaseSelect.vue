<script setup lang="ts">
defineProps<{options:{value:string;label:string}[];placeholder?:string}>()
const model=defineModel<string>({default:''})
</script>
<template><select v-model="model" class="input"><option v-if="placeholder" value="">{{placeholder}}</option><option v-for="o in options" :key="o.value" :value="o.value">{{o.label}}</option></select></template>
