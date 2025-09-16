<template>
  <MainLayout>
    <RouterView />
  </MainLayout>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import MainLayout from './layout/Layout.vue'; // Ajuste o caminho se necessário
</script>