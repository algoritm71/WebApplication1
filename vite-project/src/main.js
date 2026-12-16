/*
  Инструкция по запуску:
  1. npm install — установка зависимостей
  2. npm run dev — запуск по адресу http://localhost:5173
*/
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import './style.css'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

createApp(App).use(pinia).mount('#app')
