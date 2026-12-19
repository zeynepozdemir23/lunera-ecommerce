<script setup lang="ts">import {money} from '~/utils/format';defineProps<{price:number;original?:number}>()</script>
<template><div class="product-price"><del v-if="original&&original>price">{{money(original)}}</del><PriceText :amount="price"/></div></template>
