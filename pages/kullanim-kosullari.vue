<script setup lang="ts">import {staticInfo} from '~/utils/info';const info=staticInfo['kullanim-kosullari']!;usePageSeo(info.title,info.intro)</script>
<template><InfoArticle :info="info"/></template>
