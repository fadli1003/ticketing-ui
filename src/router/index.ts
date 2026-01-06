import AdminDashboard from '@/pages/AdminDashboard.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import Register from '@/pages/auth/Register.vue'
import HomePage from '@/pages/HomePage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,

    },
    {
      path: '/admin/dashboard',
      name: 'admin-dashboard',
      component: AdminDashboard,
    },
    {
      path: '/register',
      name: 'register',
      component: Register,

    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,

    }
  ],
})

export default router