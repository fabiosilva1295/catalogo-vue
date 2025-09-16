<template>
  <div class="p-4 h-full flex flex-col">
    <h2 class="text-xl font-bold mb-4">Meu Carrinho</h2>

    <div v-if="cartStore.items.length === 0" class="text-center my-auto">
      <i class="pi pi-shopping-cart text-4xl text-gray-400"></i>
      <p class="text-gray-500 mt-2">Seu carrinho está vazio.</p>
    </div>

    <div v-else class="flex-grow overflow-y-auto pr-2">
      <div v-for="item in cartStore.items" :key="item.id" class="flex items-center gap-4 mb-4 border-b pb-4">
        <img :src="item.thumbnail" :alt="item.title" class="w-16 h-16 object-cover rounded">
        <div class="flex-grow">
          <p class="font-semibold">{{ item.title }}</p>
          <p class="text-sm text-gray-600">${{ item.price }} x {{ item.quantity }}</p>
        </div>
        <Button 
          icon="pi pi-trash" 
          severity="danger" 
          text 
          rounded 
          @click="cartStore.removeItem(item.id)"
        />
      </div>
    </div>

    <div v-if="cartStore.items.length > 0" class="mt-auto border-t pt-4">
      <div class="flex justify-between items-center font-bold text-lg">
        <span>Total:</span>
        <span>${{ cartStore.cartTotalPrice }}</span>
      </div>
      <Button label="Finalizar Compra" class="w-full mt-4" />
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button';
import { useCartStore } from '../store/cart';

// Acessa a store do carrinho
const cartStore = useCartStore();
</script>