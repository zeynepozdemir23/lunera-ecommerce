<script setup lang="ts">
import {catalogFetch} from "~/utils/catalogFetch";
import type {ApiResponse,Collection} from '~/types';const slug=String(useRoute().params.slug);const {data,error}=await useAsyncData('collection-'+slug,()=>catalogFetch<Collection>('collections/'+slug));if(error.value||!data.value?.data)throw createError({statusCode:404,statusMessage:'Koleksiyon bulunamadı'});usePageSeo(()=>data.value?.data.name||'Koleksiyon')</script>
<template><CatalogListing :title="(data?.data.name||'')+' Koleksiyonu'" :description="data?.data.description" :initial="{collection:slug}"/></template>
