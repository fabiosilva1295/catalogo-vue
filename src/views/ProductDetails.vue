<template>
  <div class="p-4 sm:p-6 md:p-8">
    <router-link to="/" class="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6">
      <i class="pi pi-arrow-left"></i>
      Voltar para a lista
    </router-link>

    <div v-if="loading" class="text-center py-16">
      <ProgressSpinner />
    </div>

    <div v-if="error" class="text-center p-4 bg-red-100 text-red-700 rounded-lg">
      <p>Não foi possível carregar os detalhes do produto.</p>
    </div>

    <div v-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Galleria :value="product.images" :numVisible="4" containerClass="max-w-xl mx-auto" :showThumbnails="true" :showIndicators="true">
          <template #item="slotProps">
            <img :src="slotProps.item" :alt="product.title" class="w-full block rounded-lg"/>
          </template>
          <template #thumbnail="slotProps">
            <div class="grid grid-cols-4 gap-2">
                 <img :src="slotProps.item" class="w-24 h-24 object-cover rounded" />
            </div>
          </template>
        </Galleria>
      </div>

      <div class="flex flex-col">
        <Tag :value="product.category" class="mb-2 self-start" />
        <h1 class="text-4xl font-extrabold text-gray-900 mb-2">{{ product.title }}</h1>
        <p class="text-lg text-gray-600 mb-4">{{ product.brand }}</p>
        <p class="text-gray-700 leading-relaxed mb-6">{{ product.description }}</p>
        
        <div class="flex items-center gap-4 mb-6">
          <Rating :model-value="product.rating" readonly :cancel="false" />
          <span class="text-gray-500">({{ product.rating.toFixed(2) }} de 5)</span>
        </div>
        
        <div class="flex items-baseline gap-3 mb-6">
          <span class="text-4xl font-bold text-blue-700">${{ product.price }}</span>
          <Tag :value="`${product.discountPercentage}% OFF`" severity="success" />
        </div>
        
        <p class="text-md text-gray-800 mb-6">
          Estoque: <span class="font-semibold">{{ product.stock }} unidades</span>
        </p>

        <Button 
          :icon="isFavorite(product.id) ? 'pi pi-heart-fill' : 'pi pi-heart'" 
          :severity="isFavorite(product.id) ? 'danger' : 'primary'"
          @click="toggleFavorite(product.id)" 
          :label="isFavorite(product.id) ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'"
          class="w-full md:w-auto"
          size="large"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import productService from '../services/productService';
import { useFavorites } from '../store/favorites';

// Componentes do PrimeVue
import Button from 'primevue/button';
import Galleria from 'primevue/galleria';
import ProgressSpinner from 'primevue/progressspinner';
import Rating from 'primevue/rating';
import Tag from 'primevue/tag';
import type { Product } from '../models/Product';

const route = useRoute();
const product = ref<Product>();
const loading = ref(true);
const error = ref<any>(null);
const { isFavorite, toggleFavorite } = useFavorites();

onMounted(async () => {
  const productId: any = route.params.id;
  try {
    const response = await productService.getProductById(productId);
    product.value = response.data;
  } catch (err) {
    error.value = err;
    console.error("Erro ao buscar detalhes do produto:", err);
  } finally {
    loading.value = false;
  }
});
</script>