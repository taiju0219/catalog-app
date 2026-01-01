<script setup lang = "ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Product } from '../types';
import { API_URL } from '../constant';
import { formatPrice } from '../utils/currency';
const products = ref<Product[]>([]);
const route = useRoute();
const isLoading = ref(true);
const fetchAndFilterProducts = async() => {
  isLoading.value = true;
  const searchWord = route.query.q;
  try {
    const response = await fetch(`${API_URL}`);
    const data = await response.json();
    if (typeof searchWord === 'string') {
      products.value = data.filter((product: Product) => {
        const titleLower = product.title.toLowerCase();
        const wordLower = searchWord.toLowerCase();
        return titleLower.includes(wordLower);
      });
    } else {
      products.value = data;
    }
  } catch (error) {
    console.error('エラーが発生しました: ', error)
  } finally {
    isLoading.value = false;
  }
};
onMounted(() => {
  fetchAndFilterProducts();
});
watch(() => route.query.q, () => {
  fetchAndFilterProducts();
})
</script>

<template>
  <h1>検索結果</h1>
  <p v-if = "isLoading">商品データを読み込み中です</p>
  <div v-else>
    <p v-if = "products.length === 0">該当する商品は見つかりませんでした</p>
    <ul v-else>
      <li v-for = "product in products" :key = "product.id">
        <router-link :to = "`/products/${product.id}`">
          {{ product.title }}
        </router-link>
         - {{ formatPrice(product.price)}}
      </li>
    </ul>
  </div>
</template>