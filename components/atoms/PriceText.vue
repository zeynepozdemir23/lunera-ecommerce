<script setup lang="ts">import {money} from '~/utils/format';defineProps<{amount:number}>()</script>
<template><span class="price">{{money(amount)}}</span></template>
