<script setup lang = "ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();
const keyword = ref('');
const onSearch = () => {
  router.push({ path: '/search', query: { q: keyword.value } });
};
</script>

<template>
  <h1>商品カタログへようこそ</h1>
  <input type="text" v-model = "keyword" placeholder = "商品名を入力">
  <button @click = "onSearch">検索</button>
</template>