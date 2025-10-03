import { createApp } from 'vue'
import App from './App.vue'
import router from '../src/Router' // importa o router

const app = createApp(App)

app.use(router) // adiciona o router
app.mount('#app')
