<script setup lang="ts">defineProps<{value:number}>()</script>
<template><span class="rating" :aria-label="value+' / 5'"><span aria-hidden="true">★★★★★</span> <small>{{value.toFixed(1)}}</small></span></template>
