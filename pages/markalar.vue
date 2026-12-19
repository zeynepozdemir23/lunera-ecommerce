<script setup lang="ts">
import {catalogFetch} from "~/utils/catalogFetch";
import type {ApiResponse,Brand} from '~/types';usePageSeo('Markalar');const {data,pending,error,refresh}=await useAsyncData('brands',()=>catalogFetch<Brand[]>('brands'))</script>
<template><section class="container content-page"><SectionTitle title="Markalarımız"/><LoadingSpinner v-if="pending"/><BaseButton v-else-if="error" @click="refresh">Tekrar dene</BaseButton><div v-else class="brand-grid"><NuxtLink v-for="b in data?.data" :key="b.slug" :to="'/marka/'+b.slug"><h2>{{b.name}}</h2><p>{{b.description}}</p></NuxtLink></div></section></template>
