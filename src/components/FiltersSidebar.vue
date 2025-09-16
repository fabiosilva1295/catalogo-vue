<template>
  <div class="p-4 bg-white h-min md:h-full relative border border-gray-200">
    <h2 class="text-xl font-bold mb-6 border-b border-neutral-50 text-neutral-600 pb-2">Filtros</h2>

    <div class="mb-6">
      <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Nome do Produto</label>
      <IconField>
        <InputIcon class="pi pi-search" />
        <InputText id="name" v-model="localName" placeholder="Ex: iPhone" class="w-full" />
      </IconField>
    </div>

    <div class="mb-6">
      <label class="block text-sm font-medium text-gray-700 mb-2">Faixa de Preço</label>
      <Slider v-model="localPriceRange" range :min="0" :max="2000" class="w-full" />
      <div class="flex justify-between text-sm text-gray-600 mt-2">
        <span>${{ localPriceRange[0] }}</span>
        <span>${{ localPriceRange[1] }}</span>
      </div>
    </div>

    <div class="mb-6">
      <div class="flex items-center">
        <InputSwitch 
          :model-value="filters.showOnlyFavorites"
          @update:model-value="$emit('update:showOnlyFavorites', $event)" 
        />
        <span class="ml-3 text-gray-600">Apenas favoritos</span>
      </div>
    </div>

    <Button label="Limpar Filtros" icon="pi pi-times" severity="secondary" outlined @click="$emit('clear-filters')"
      class="w-full absolute" />
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import InputSwitch from 'primevue/inputswitch';
import InputText from 'primevue/inputtext';
import Slider from 'primevue/slider';

import { refDebounced } from '@vueuse/core';
import { ref, watch } from 'vue';

const props = defineProps({
  filters: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits([
  'update:name',
  'update:priceRange',
  'update:sortBy',
  'update:showOnlyFavorites',
  'clear-filters',
]);



const DEBOUNCE_TIME = 350;

const localName = ref(props.filters.name);
const localPriceRange = ref(props.filters.priceRange);

const debouncedName = refDebounced(localName, DEBOUNCE_TIME);
const debouncedPriceRange = refDebounced(localPriceRange, DEBOUNCE_TIME);



watch(debouncedName, (newName) => {
  emit('update:name', newName);
});

watch(debouncedPriceRange, (newRange) => {
  emit('update:priceRange', newRange);
});

watch(() => props.filters.name, (parentName) => {
  localName.value = parentName;
});

watch(() => props.filters.priceRange, (parentRange) => {
  localPriceRange.value = parentRange;
});
</script>