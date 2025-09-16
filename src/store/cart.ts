// src/store/cartStore.ts

import { useStorage } from '@vueuse/core';
import { defineStore } from 'pinia';
import { computed } from 'vue';

// Definindo os tipos para clareza
interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  // ... outras propriedades do produto
}

interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

// 'useCartStore' é o hook que usaremos nos componentes para acessar a store
export const useCartStore = defineStore('shopping-cart', () => {
  // --- STATE ---
  // Usamos useStorage para que o ref 'items' seja automaticamente
  // sincronizado com o localStorage na chave 'shopping-cart-items'.
  const items = useStorage<CartItem[]>('shopping-cart-items', []);

  // --- GETTERS (como computed properties) ---
  const cartTotalItems = computed(() => {
    // Soma a quantidade de todos os itens no carrinho
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const cartTotalPrice = computed(() => {
    // Calcula o preço total (quantidade * preço)
    const total = items.value.reduce((total, item) => total + (item.price * item.quantity), 0);
    return total.toFixed(2); // Formata para 2 casas decimais
  });

  // --- ACTIONS (como funções) ---
  function addItem(product: Product) {
    const existingItem = items.value.find(item => item.id === product.id);

    if (existingItem) {
      // Se o item já existe, apenas incrementa a quantidade
      existingItem.quantity++;
    } else {
      // Se não existe, adiciona o produto como um novo item no carrinho
      items.value.push({ ...product, quantity: 1 });
    }
  }

  function removeItem(productId: number) {
    items.value = items.value.filter(item => item.id !== productId);
  }

  function updateQuantity(productId: number, newQuantity: number) {
    const item = items.value.find(item => item.id === productId);
    if (item) {
      if (newQuantity > 0) {
        item.quantity = newQuantity;
      } else {
        // Se a quantidade for 0 ou menor, remove o item
        removeItem(productId);
      }
    }
  }
  
  function clearCart() {
    items.value = [];
  }

  // Expõe o state, getters e actions para os componentes poderem usar
  return {
    items,
    cartTotalItems,
    cartTotalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart
  };
});