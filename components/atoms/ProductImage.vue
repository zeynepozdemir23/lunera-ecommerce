<script setup lang="ts">
const props = defineProps<{ index: number; label: string; productId?: string }>()
const position = computed(() => {
  const id = props.productId
  if (id && /^LUN-\d{4}$/.test(id) && Number(id.slice(4)) >= 1 && Number(id.slice(4)) <= 136) {
    return {
      backgroundImage: `url(/images/lunera-v2/${id}.webp)`,
      backgroundSize: 'contain',
      backgroundPosition: 'center',
      backgroundColor: '#f8f4ee'
    }
  }
  return { backgroundPosition: (props.index % 4) * 100 / 3 + '% ' + Math.floor(props.index / 4) * 50 + '%' }
})
</script>
<template><div class="product-image" role="img" :aria-label="label" :style="position"/></template>
