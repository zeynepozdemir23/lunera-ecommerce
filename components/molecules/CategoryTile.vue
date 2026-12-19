<script setup lang="ts">defineProps<{name:string;image:number;to:string}>()</script>
<template><NuxtLink class="category-tile" :to="to"><ProductImage :index="image" :label="name"/><span>{{name}}</span></NuxtLink></template>
