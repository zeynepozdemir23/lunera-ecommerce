<script setup lang="ts">defineProps<{tone?:'gold'|'green'|'neutral'}>()</script>
<template><span :class="['status-badge',tone||'neutral']"><slot/></span></template>
