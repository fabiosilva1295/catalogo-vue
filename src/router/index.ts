import { createRouter, createWebHistory } from 'vue-router';
import ProductListView from '../views/ProductListView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'ProductList',
      component: ProductListView
    },
    {
      // Rota dinâmica que captura o ID do produto
      path: '/product/:id',
      name: 'ProductDetail',
      // Lazy load para a página de detalhes
      component: () => import('../views/ProductDetails.vue')
    }
  ]
})

export default router