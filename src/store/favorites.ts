
import { ref, watch } from 'vue';

// Estado reativo que armazena os IDs dos produtos favoritos
const favoriteIds = ref(new Set(JSON.parse(localStorage.getItem('favorites') || '[]')));

// Salva os favoritos no localStorage sempre que a lista muda
watch(favoriteIds, (newFavorites) => {
  localStorage.setItem('favorites', JSON.stringify(Array.from(newFavorites.values())));
}, { deep: true });


export function useFavorites() {

  const isFavorite = (productId: any) => {
    return favoriteIds.value.has(productId);
  };

  const toggleFavorite = (productId : any) => {
    if (favoriteIds.value.has(productId)) {
      favoriteIds.value.delete(productId);
    } else {
      favoriteIds.value.add(productId);
    }
  };

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite
  };
}