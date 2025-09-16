<template>
  <div class="flex flex-col h-full rounded-lg bg-white border border-gray-200 shadow-md overflow-hidden">
    
    <router-link :to="{ name: 'ProductDetail', params: { id: product.id } }" class="relative">
      <span class="absolute top-2 left-2 rounded-md bg-pink-500 px-2 py-1 text-xs font-semibold text-white">
        -{{ Math.round(product.discountPercentage) }}%
      </span>

      <button
        @click.prevent.stop="onToggleFavorite()" 
        class="absolute top-2 right-2 p-1 rounded-full bg-white/50 backdrop-blur-sm text-gray-500 hover:text-red-500 transition-colors"
      >
        <svg v-if="isFavorite" class="h-6 w-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
        </svg>
        <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 016.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
        </svg>
      </button>

      <img class="mx-auto h-40 w-full object-contain p-4" :src="product.thumbnail" :alt="product.title">
    </router-link>

    <div class="px-5 pb-5 flex flex-col flex-grow">
      <p class="text-sm text-gray-500 mb-1 capitalize">{{ product.category }}</p>
      <h5 class="text-lg font-semibold tracking-tight text-slate-900 truncate">{{ product.title }}</h5>

      <div class="flex items-center mt-2.5 mb-4">
        <Rating :model-value="product.rating" readonly :cancel="false" />
        <span class="ml-2 text-sm text-gray-600">({{ product.rating.toFixed(2) }})</span>
      </div>
      
      <div class="flex items-center mb-5 justify-between">
        <p class="text-2xl font-bold text-slate-900">${{ product.price }}</p>
        <p v-if="product.discountPercentage > 0" class="ml-2 text-sm text-slate-400 line-through">
          ${{ (product.price / (1 - product.discountPercentage / 100)).toFixed(0) }}
        </p>
      </div>

      <Button 
        label="Adicionar ao Carrinho" 
        icon="pi pi-shopping-cart" 
        class="w-full mt-auto mt-3"
        @click.prevent.stop="onAddToCart()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button';
import Rating from 'primevue/rating';
import type { ProductProps } from '../models/Product';


const props = defineProps<ProductProps>();
const emit = defineEmits(['toggle-favorite', 'add-to-cart']);

// 3. Função local que emite o evento para o componente pai com o ID do produto
const onToggleFavorite = () => {
  emit('toggle-favorite', props.product.id);
};

const onAddToCart = () => {
  // Emitimos o objeto inteiro do produto, pois o carrinho precisará de mais detalhes (preço, nome, etc.)
  emit('add-to-cart', props.product);
};
</script>