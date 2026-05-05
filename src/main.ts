import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './router'
import App from './App.vue'
import './style.css'

const app = createApp(App)
const pinia = createPinia()
const router = createRouter({ history: createWebHistory(), routes })

app.use(pinia)
app.use(router)
app.mount('#app')
