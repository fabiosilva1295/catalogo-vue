import PrimeVue from 'primevue/config';
import { createApp } from 'vue';
import router from './router/';

import { createPinia } from 'pinia';
import App from './App.vue';
import appPreset from './assets/theme/ga-preset';
import './style.css';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(PrimeVue, {
    theme: {
        preset: appPreset,
        darkModeSelector: '.appDark'
    }
});

app.mount('#app');