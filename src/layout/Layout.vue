<template>
  <div class="flex h-screen  overflow-hidden  font-sans">
    <aside
      class=" hidden absolute border-e-1 border-neutral-100 z-20 w-64 transform surface-0 p-4 text-white transition-transform duration-300 ease-in-out md:relative md:translate-x-0"
      :class="{ '-translate-x-full': !isSidebarOpen }">
      <div class="mb-8 text-2xl font-bold">Productify</div>

    </aside>

    <div class="flex flex-1 flex-col ">
      <AppHeader @toggle-sidebar="toggleSidebar" />

      <main class="flex-1 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
import AppHeader from '../components/Header.vue';

 
  const isSidebarOpen = ref(true);
  
  function toggleSidebar() {
    isSidebarOpen.value = !isSidebarOpen.value;
  }

</script>