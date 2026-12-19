<script setup lang="ts">
import {catalogFetch} from "~/utils/catalogFetch";
import type {ApiResponse,Brand} from '~/types';const slug=String(useRoute().params.slug);const {data,error}=await useAsyncData('brand-'+slug,()=>catalogFetch<Brand>('brands/'+slug));if(error.value||!data.value?.data)throw createError({statusCode:404,statusMessage:'Marka bulunamadı'});usePageSeo(()=>data.value?.data.name||'Marka')</script>
<template><CatalogListing :title="data?.data.name||'Marka'" :description="data?.data.description" :initial="{brand:slug}"/></template>
