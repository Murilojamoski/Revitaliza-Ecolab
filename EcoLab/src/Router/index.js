import { createRouter, createWebHistory } from 'vue-router'
import InitPage from '../Views/InitPage.vue' 
import RevitalizandoPage from '../Views/RevitalizandoPage.vue'
import TeamPage from '../Views/TeamPage.vue' 

const routes = [
  {
    path: '/',
    name: 'InitPage',
    component: InitPage
  },
  {
    path: '/equipe', 
    name: 'TeamPage',
    component: TeamPage
  },
  {
    path: '/revitalizando',
    name: 'RevitalizandoPage',
    component: RevitalizandoPage

  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router