import axios from 'axios';
import type { Product } from '../models/Product';

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export default {
  // Busca uma lista paginada de produtos
  getProducts({ limit = 12, skip = 0, sort }: { limit?: number; skip?: number; sort?: string }): Promise<{ data: ProductResponse }> {
    return apiClient.get('/products', {
      params: { limit, skip, sort }
    });
  },

  // Busca um produto específico pelo seu ID
  getProductById(id: string): Promise<{ data: Product }> {
    return apiClient.get(`/products/${id}`);
  },
};
