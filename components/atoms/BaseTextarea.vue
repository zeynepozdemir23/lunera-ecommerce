<script setup lang="ts">
defineProps<{placeholder?:string}>();const model=defineModel<string>({default:''})
</script>
<template><textarea v-model="model" class="input" rows="4" :placeholder="placeholder"/></template>
