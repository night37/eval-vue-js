import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
      {
        path: '/',
        name: 'home',
        alias:'/home',
        component: () => import('../views/Home.vue')
      },
      {
        path: '/exercice',
        name: 'exercice',
        alias:'/exercice',
        component: () => import('../views/exercice/Exercice.vue')
      },
      {
        path: '/formulaire',
        name: 'formulaire',
        alias:'/formulaire',
        component: () => import('../views/formulaire/FormContainer.vue')
      },
  ],
})

export default router
