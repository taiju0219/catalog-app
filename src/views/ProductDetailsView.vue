<script setup lang = "ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import type { Product } from '../types';
import { API_URL } from '../constant';
import { formatPrice } from '../utils/currency';
const route = useRoute();
const productId = route.params.id;
const product = ref<Product>();
const isLoading = ref(true);
const fetchProduct = async() => {
  try {
    const url = await fetch(`${API_URL}/${productId}`);
    const data = await url.json();
    product.value = data;
  } catch (error) {
    console.error('商品データが読み込めませんでした: ', error);
  } finally {
    isLoading.value = false;
  }
}
onMounted(() => {
  fetchProduct();
});
</script>

<template>
  <p v-if = "isLoading">商品データを読み込み中です</p>
  <div v-else-if = "product">
    <h1>{{ product.title }}</h1>
    <img :src="product.image" alt="商品画像" width = "200">
    <p>{{ product.description }}</p>
    <p>価格: {{ formatPrice(product.price) }}</p>
  </div>
</template>