<script setup lang="ts">
withDefaults(defineProps<{variant?:'primary'|'outline'|'ghost';type?:'button'|'submit';disabled?:boolean}>(),{variant:'primary',type:'button'})
</script>
<template><button :class="['btn','btn-'+variant]" :type="type" :disabled="disabled"><slot/></button></template>
