<template>
  <div width="160px" class="border border-gray-200 rounded-lg p-4 shadow-md bg-white">
    <Skeleton width="100%" height="12rem" borderRadius="8px" />

    <div class="mt-4">
      <Skeleton width="85%" height="1.5rem" borderRadius="8px" class="mb-2" />
      
      <Skeleton width="50%" height="1rem" borderRadius="8px" />
    </div>
  </div>
</template>

<script setup lang="ts">
    import Skeleton from 'primevue/skeleton';
</script>