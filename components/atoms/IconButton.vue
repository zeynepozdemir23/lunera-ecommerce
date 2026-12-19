<script setup lang="ts">defineProps<{label:string;active?:boolean}>()</script>
<template><button class="icon-btn" :class="{'is-active':active}" :title="label" :aria-label="label"><slot/></button></template>
