<script setup lang="ts">const model=defineModel<boolean>({default:false})</script>
<template><label class="check"><input v-model="model" type="checkbox"><span><slot/></span></label></template>
