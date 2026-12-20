<script setup lang="ts">
const route = useRoute()
const ui = useUiStore()

watch(
  () => route.fullPath,
  () => {
    ui.close()
  }
)
</script>

<template>
  <NuxtLoadingIndicator color="#b8995c" />

  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>