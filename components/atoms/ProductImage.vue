<script setup lang="ts">
const props=defineProps<{index:number;label:string}>()
const position=computed(()=>({backgroundPosition:(props.index%4)*100/3+'% '+Math.floor(props.index/4)*50+'%'}))
</script>
<template><div class="product-image" role="img" :aria-label="label" :style="position"/></template>
