<script setup lang="ts">
defineProps<{type?:string;placeholder?:string;autocomplete?:string;required?:boolean}>()
const model=defineModel<string>({default:''})
</script>
<template><input v-model="model" class="input" :type="type||'text'" :placeholder="placeholder" :autocomplete="autocomplete" :required="required"></template>
