<template>
  <div class="h-full">
    <div class="flex flex-col h-full lg:flex-row">
      <aside class="lg:w-80 h-full flex-shrink-0">
        <FilterSidebar 
          :filters="filters" 
          @update:name="filters.name = $event"
          @update:priceRange="filters.priceRange = $event" 
          @update:showOnlyFavorites="filters.showOnlyFavorites = $event" 
          @clear-filters="clearFilters"
          class="sticky top-4" 
        />
      </aside>

      <main class="flex-1 min-w-0">
        <div class="h-full relative overflow-y-auto">
          <div v-if="loading">
            <ProductGridSkeleton :count="INITIAL_ITEMS_LIMIT" />
          </div>
          <div v-if="error" class="text-center p-4  rounded-lg">
            <p>Ocorreu um erro ao buscar os produtos</p>
          </div>

          <div v-if="!loading && !error && filteredProducts.length === 0" class="text-center p-8 rounded-lg">
            <h3 class="text-xl font-semibold text-gray-700">Nenhum produto encontrado</h3>
            <p class="text-gray-500 mt-2">Tente ajustar seus filtros.</p>
          </div>

          <DataView v-if="!loading && !error && filteredProducts.length > 0" :value="filteredProducts" :layout="layout">
            <template #header>
              <div class="flex justify-end">
                <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                  <template #option="{ option }">
                    <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                  </template>
                </SelectButton>
              </div>
            </template>
            <template #grid="slotProps">
              <div class="grid bg-none p-2 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                <ProductCard 
                  :product="item" 
                  :isFavorite="isFavorite(item.id)" 
                  @toggle-favorite="toggleFavorite"
                  v-for="(item, index) in slotProps.items" 
                  :key="item.id" 
                />

                <ProductCardSkeleton v-if="loadingMore" v-for="n in 5" :key="n" />
              </div>
            </template>
          </DataView>

          <div v-if="hasMoreProducts" class="text-center mt-8">

            <div  class="text-center">
              <Button 
                label="Carregar Mais" 
                icon="pi pi-plus" 
                @click="loadMoreProducts" 
                :disabled="loadingMore" 
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import productService from '../services/productService';
import { useFavorites } from '../store/favorites';

// Componentes
import { SelectButton } from 'primevue';
import Button from 'primevue/button';
import DataView from 'primevue/dataview';
import FilterSidebar from '../components/FiltersSidebar.vue';
import ProductCard from '../components/ProductCard.vue';
import type { Product } from '../models/Product';

// skeletons
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton.vue';



const allProducts = ref<Product[]>([]);
const loading = ref(true);
const error = ref(null);
const layout = ref('grid');
const options = ref(['list', 'grid']);
const totalProducts = ref(0);
const loadingMore = ref(false); 


const ITEMS_PER_PAGE = 10;
const INITIAL_ITEMS_LIMIT = 10;

const { isFavorite, toggleFavorite } = useFavorites();

const minPrice = ref(0);
const maxPrice = ref(2000);



const defaultFilters = reactive({
  name: '',
  priceRange: [minPrice.value, maxPrice.value], 
  showOnlyFavorites: false,
});

const filters = reactive({ ...defaultFilters });

const clearFilters = () => {
  Object.assign(filters, defaultFilters);
};

const filteredProducts = computed(() => {
  let products = [...allProducts.value];

  if (filters.name) {
    products = products.filter((p: Product) =>
      p.title.toLowerCase().includes(filters.name.toLowerCase())
    );
  }
  products = products.filter((p: Product) =>
    p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
  );
  if (filters.showOnlyFavorites) {
    products = products.filter(p => isFavorite(p.id));
  }

  
  products.sort((a: Product, b: Product) => {
    return a.id - b.id;
  });

  return products;
});

const hasMoreProducts = computed(() => {
  const filtersActive = filters.name || filters.showOnlyFavorites;
  return !filtersActive && allProducts.value.length < totalProducts.value;
});

const fetchInitialProducts = async () => {
  try {
    loading.value = true;
    const response: any = await productService.getProducts({
      limit: ITEMS_PER_PAGE,
      skip: 0
    });
    allProducts.value = response.data.products;
    totalProducts.value = response.data.total;
  } catch (err: any) {
    error.value = err;
    console.error("Erro ao buscar produtos:", err);
  } finally {
    loading.value = false;
  }
};

const loadMoreProducts = async () => {
  if (loadingMore.value) return;
  loadingMore.value = true;
  try {
    const skip = allProducts.value.length;
    const response = await productService.getProducts({
      limit: ITEMS_PER_PAGE,
      skip: skip
    });
    allProducts.value.push(...response.data.products);
  } catch (err: any) {
    console.error("Erro ao carregar mais produtos:", err);
  } finally {
    loadingMore.value = false;
  }
};

onMounted(() => {
  fetchInitialProducts();
});
</script>