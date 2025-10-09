import { createRouter, createWebHistory } from 'vue-router'
import InitPage from '../Views/InitPage.vue' 
import RevitalizandoPage from '../Views/RevitalizandoPage.vue'
import TeamPage from '@/Views/TeamPage.vue'

const routes = [
  {
    path: '/',
    name: 'InitPage',
    component: InitPage
  },
  {
    path: '/revitalizando',
    name: 'RevitalizandoPage',
    component: RevitalizandoPage
  },
  {
    path: '/team',
    name:  'TeamPage',
    component: TeamPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router