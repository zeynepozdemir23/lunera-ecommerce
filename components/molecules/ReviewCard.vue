<script setup lang="ts">import type {Review} from '~/types';defineProps<{review:Review}>()</script>
<template><article class="review"><RatingStars :value="review.rating"/><strong>{{review.author}}</strong><p>{{review.comment}}</p><small>{{review.date}}</small></article></template>
