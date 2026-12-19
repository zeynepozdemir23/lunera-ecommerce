<script setup lang="ts">defineProps<{label:string;error?:string;type?:string;placeholder?:string;autocomplete?:string}>();const model=defineModel<string>({default:''})</script>
<template><label class="field"><span>{{label}}</span><BaseInput v-model="model" :type="type" :placeholder="placeholder" :autocomplete="autocomplete"/><FieldError :message="error"/></label></template>
