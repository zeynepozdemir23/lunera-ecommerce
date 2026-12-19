<script setup lang="ts">
import {catalogFetch} from "~/utils/catalogFetch";
import type {ApiResponse,Collection} from '~/types';usePageSeo('Koleksiyonlar');const {data,pending,error,refresh}=await useAsyncData('collections',()=>catalogFetch<Collection[]>('collections'))</script>
<template><section class="container content-page"><Breadcrumb :items="[{label:'Koleksiyonlar'}]"/><SectionTitle title="Koleksiyonlarımız" subtitle="Her hikâyeye özel bir tasarım dili"/><LoadingSpinner v-if="pending"/><BaseButton v-else-if="error" @click="refresh">Tekrar dene</BaseButton><div v-else class="collection-grid"><CategoryTile v-for="c in data?.data" :key="c.slug" :name="c.name" :image="c.image" :to="'/koleksiyon/'+c.slug"/></div></section></template>
