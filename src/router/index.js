import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import Services from '@/components/services.vue'
import Work from '@/components/work.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/',
      name: 'services',
      component: Services,
    },
    {
      path: '/',
      name: 'work',
      component: Work,
    },
    
  ],
})

export default router
