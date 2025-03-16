import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import './assets/tailwind.css'
// @ts-ignore
import { definePreset } from '@primeuix/themes'

createApp(App)
  .use(store)
  .use(router)
  .use(PrimeVue, {
    theme: {
      preset: definePreset(Aura, {
        semantic: {
          primary: {
            50: '{Purple.50}',
            100: '{Purple.100}',
            200: '{Purple.200}',
            300: '{Purple.300}',
            400: '{Purple.400}',
            500: '{Purple.500}',
            600: '{Purple.600}',
            700: '{Purple.700}',
            800: '{Purple.800}',
            900: '{Purple.900}',
            950: '{Purple.950}',
          },
        },
      }),
      options: {
        prefix: 'p',
        darkModeSelector: false,
        cssLayer: false,
      },
    },
  })
  .mount('#app')
