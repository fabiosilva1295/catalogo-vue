<template>
  <header class="flex-shrink-0 border-b-1 border-neutral-100 bg-surface-0 p-4 ">
    <div class="flex items-center justify-end">


      <div class="flex items-center gap-5">
        <button class="relative rounded p-1 text-gray-600 hover:bg-gray-100 focus:outline-none">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          <span class="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">3</span>
        </button>
        
        <div class="relative">
          <button class="h-10 w-10 rounded-full">
            <img 
              class="h-full w-full rounded-full object-cover" 
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
              alt="Avatar do usuário" 
            />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const emit = defineEmits(['toggle-sidebar']);
</script>